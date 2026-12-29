import "server-only";

import { z } from "zod";
import {
  contactSchema,
  type ContactFields,
} from "@/lib/validations/contact.schema";

const maxMessageLength = 4096;
const timeoutMs = 10_000;

const credentials = z.object({
  TELEGRAM_BOT_TOKEN: z
    .string()
    .trim()
    .regex(/^\d+:[A-Za-z0-9_-]+$/),
  TELEGRAM_CHAT_ID: z
    .string()
    .trim()
    .regex(/^[1-9]\d*$/),
});

const receipt = z.object({
  ok: z.literal(true),
  result: z.object({
    message_id: z.int().positive(),
    chat: z.object({ type: z.literal("private"), id: z.int().positive() }),
  }),
});

export type ContactNotification = ContactFields;

type NotificationResult =
  | { ok: true }
  | {
      ok: false;
      error:
        | "configuration"
        | "invalid"
        | "tooLong"
        | "timeout"
        | "network"
        | "rateLimited"
        | "rejected";
    };

function formatNotification({
  name,
  email,
  subject,
  message,
}: ContactNotification) {
  return [
    "📩 NEW PORTFOLIO MESSAGE",
    "",
    `👤 Name: ${name}`,
    `📧 Email: ${email}`,
    `📌 Subject: ${subject}`,
    "",
    "💬 Message:",
    message.replace(/\r\n?/g, "\n"),
    "",
    "🌐 Source: Portfolio Contact Form",
  ].join("\n");
}

export async function sendContactNotification(
  input: ContactNotification,
): Promise<NotificationResult> {
  const config = credentials.safeParse(process.env);
  if (!config.success) {
    for (const issue of config.error.issues) {
      console.error("Missing or invalid Telegram variable", issue.path[0]);
    }
    return { ok: false, error: "configuration" };
  }

  const parsed = contactSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: "invalid" };

  // Telegram counts the rendered text after resolving HTML entities.
  const message = formatNotification(parsed.data);
  if (message.length > maxMessageLength) return { ok: false, error: "tooLong" };
  const text = message
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");

  const { TELEGRAM_BOT_TOKEN: token, TELEGRAM_CHAT_ID: chatId } = config.data;
  const signal = AbortSignal.timeout(timeoutMs);
  try {
    // A lost response can still mean delivery. Never retry automatically.
    const response = await fetch(
      `https://api.telegram.org/bot${token}/sendMessage`,
      {
        method: "POST",
        redirect: "error",
        cache: "no-store",
        signal,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: chatId,
          text,
          parse_mode: "HTML",
          link_preview_options: { is_disabled: true },
        }),
      },
    );
    if (response.status === 429) return { ok: false, error: "rateLimited" };
    if (!response.ok) return { ok: false, error: "rejected" };

    const result = receipt.safeParse(await response.json());
    if (!result.success || String(result.data.result.chat.id) !== chatId) {
      return { ok: false, error: "rejected" };
    }
    return { ok: true };
  } catch (error) {
    // Network errors may contain the full bot URL. Never log or forward them.
    if (signal.aborted) return { ok: false, error: "timeout" };
    if (error instanceof SyntaxError) return { ok: false, error: "rejected" };
    return { ok: false, error: "network" };
  }
}
