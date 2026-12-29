import "server-only";

import { ApiError, FinishReason, GoogleGenAI } from "@google/genai";
import {
  maxReplyLength,
  type ChatRequest,
} from "@/lib/validations/chat.schema";
import { lexiSystemInstruction } from "./prompt";

type ChatResult =
  | { reply: string }
  | { error: "unavailable" | "timeout" | "noReply" }
  | { error: "rateLimited"; retryMs: number };

function quotaDelay(error: ApiError) {
  // The SDK serializes the provider error as JSON. Only use its retry duration.
  const delay = error.message.match(/"retryDelay"\s*:\s*"(\d+(?:\.\d+)?)s"/);
  const seconds = delay ? Number(delay[1]) : 60;
  return Math.min(86400, Math.max(1, Math.ceil(seconds))) * 1000;
}

export async function generateReply(
  { message, history }: ChatRequest,
  signal: AbortSignal,
): Promise<ChatResult> {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  const model = process.env.GEMINI_MODEL?.trim();
  if (!apiKey || !model) {
    if (!apiKey) console.error("Missing GEMINI_API_KEY");
    if (!model) console.error("Missing GEMINI_MODEL");
    return { error: "unavailable" };
  }

  const timeout = AbortSignal.timeout(50_000);
  try {
    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        retryOptions: { attempts: 2, httpStatusCodes: [502, 503] },
      },
    });
    const response = await ai.models.generateContent({
      model,
      contents: [
        ...history.flatMap((turn) => [
          { role: "user", parts: [{ text: turn.message }] },
          { role: "model", parts: [{ text: turn.reply }] },
        ]),
        { role: "user", parts: [{ text: message }] },
      ],
      config: {
        systemInstruction: lexiSystemInstruction,
        abortSignal: AbortSignal.any([signal, timeout]),
        maxOutputTokens: 2048,
      },
    });

    if (response.candidates?.[0]?.finishReason !== FinishReason.STOP) {
      return { error: "noReply" };
    }
    const reply = response.text?.trim();
    if (!reply || reply.length > maxReplyLength || reply.includes(apiKey)) {
      return { error: "noReply" };
    }
    return { reply };
  } catch (error) {
    if (timeout.aborted) return { error: "timeout" };
    if (error instanceof ApiError && error.status === 429) {
      return { error: "rateLimited", retryMs: quotaDelay(error) };
    }
    return { error: "unavailable" };
  }
}
