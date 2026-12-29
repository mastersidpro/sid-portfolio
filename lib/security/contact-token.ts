import "server-only";

import { createHmac, timingSafeEqual } from "node:crypto";

const minAgeMs = 2000;
const maxAgeMs = 2 * 60 * 60 * 1000;

function signature(timestamp: string) {
  const secret = process.env.TELEGRAM_BOT_TOKEN?.trim();
  if (!secret) return null;
  // Separate the form-signing key from the bot credential across instances.
  const key = createHmac("sha256", secret)
    .update("portfolio/contact/v1")
    .digest();
  return createHmac("sha256", key).update(timestamp).digest("base64url");
}

export function issueFormToken() {
  const timestamp = String(Date.now());
  const mac = signature(timestamp);
  return mac
    ? { token: `${timestamp}.${mac}`, waitMs: minAgeMs, ttlMs: maxAgeMs }
    : null;
}

export function validFormToken(token: string) {
  if (!/^\d{13}\.[\w-]{43}$/.test(token)) return false;
  const [timestamp, mac] = token.split(".");
  const age = Date.now() - Number(timestamp);
  if (age < minAgeMs || age > maxAgeMs) return false;
  const expected = signature(timestamp);
  return (
    expected !== null &&
    timingSafeEqual(Buffer.from(mac), Buffer.from(expected))
  );
}
