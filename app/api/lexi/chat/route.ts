import { generateReply } from "@/lib/lexi/gemini";
import {
  clientKey,
  cooldowns,
  fingerprint,
  slidingWindow,
} from "@/lib/security/limits";
import { limited, readJson, sameOrigin } from "@/lib/security/request";
import { chatSchema } from "@/lib/validations/chat.schema";

const minute = 60_000;
const checkRequests = slidingWindow(12, minute);
const checkBurst = slidingWindow(3, 10_000);
const checkVolume = slidingWindow(60, minute);
const pending = cooldowns();
let quotaReset = 0;

function chatLimit(localDelay = 0) {
  const quotaDelay = quotaReset - Date.now();
  const response = limited(Math.max(localDelay, quotaDelay));
  if (quotaDelay > 0) response.headers.set("X-Lexi-Limit", "quota");
  return response;
}

function failure(status: number, error: string) {
  return Response.json({ error }, { status });
}

export async function POST(request: Request) {
  if (!sameOrigin(request)) return failure(403, "Request unavailable.");
  const client = clientKey(request);
  const delay = checkBurst(client) || checkRequests(client);
  if (delay) return chatLimit(delay);

  const body = await readJson(request, 64 * 1024);
  if ("status" in body) return failure(body.status, "Invalid chat request.");
  const parsed = chatSchema.safeParse(body.data);
  if (!parsed.success)
    return failure(400, "Check your message and conversation history.");

  const key = fingerprint([client, parsed.data]);
  const wait = pending.remaining(key);
  if (wait || quotaReset > Date.now()) return chatLimit(wait);
  const volumeDelay = checkVolume("gemini");
  if (volumeDelay) return limited(volumeDelay);

  pending.set(key, 60_000);
  const result = await generateReply(parsed.data, request.signal);
  pending.set(key, "reply" in result ? 10_000 : 0);
  if ("reply" in result) {
    return Response.json(result, { headers: { "Cache-Control": "no-store" } });
  }

  switch (result.error) {
    case "rateLimited":
      quotaReset = Math.max(quotaReset, Date.now() + result.retryMs);
      return chatLimit();
    case "timeout":
      return failure(504, "Lexi took too long to respond. Please try again.");
    case "noReply":
      return failure(502, "Lexi couldn't answer that. Try a shorter question.");
    case "unavailable":
      return failure(
        503,
        "Lexi is temporarily unavailable. Please try again later.",
      );
  }
}
