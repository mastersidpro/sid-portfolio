import { z } from "zod";
import { issueFormToken, validFormToken } from "@/lib/security/contact-token";
import {
  clientKey,
  cooldowns,
  fingerprint,
  slidingWindow,
} from "@/lib/security/limits";
import { limited, readJson, sameOrigin } from "@/lib/security/request";
import { sendContactNotification } from "@/lib/telegram/telegram.service";
import { contactSchema } from "@/lib/validations/contact.schema";

const minute = 60_000;
const checkRequests = slidingWindow(20, minute);
const checkSubmissions = slidingWindow(3, 10 * minute);
const checkVolume = slidingWindow(15, minute);
const duplicates = cooldowns();
const submission = contactSchema.extend({
  website: z.literal(""),
  token: z.string().max(100),
});

function failure(status: number) {
  return Response.json({ ok: false }, { status });
}

export function GET(request: Request) {
  // Same-origin fetches can set this header without a CORS preflight.
  if (request.headers.get("x-contact-form") !== "1") return failure(403);
  const delay = checkRequests(clientKey(request));
  if (delay) return limited(delay);
  const ticket = issueFormToken();
  if (!ticket) return failure(503);
  return Response.json(ticket, {
    headers: { "Cache-Control": "private, no-store" },
  });
}

export async function POST(request: Request) {
  if (!sameOrigin(request)) return failure(403);
  const client = clientKey(request);
  const delay = checkRequests(client);
  if (delay) return limited(delay);

  const body = await readJson(request, 24 * 1024);
  if ("status" in body) return failure(body.status);
  const parsed = submission.safeParse(body.data);
  if (!parsed.success || !validFormToken(parsed.data.token))
    return failure(400);

  const { name, email, subject, message } = parsed.data;
  const key = fingerprint([
    email.toLowerCase(),
    subject,
    message.replace(/\r\n?/g, "\n"),
  ]);
  const wait =
    duplicates.remaining(key) ||
    checkSubmissions(client) ||
    checkVolume("telegram");
  if (wait) return limited(wait);

  // Reserve before awaiting delivery, including concurrent submissions.
  duplicates.set(key, 30_000);
  const result = await sendContactNotification({
    name,
    email,
    subject,
    message,
  });
  if (result.ok) {
    duplicates.set(key, 10 * minute);
    return Response.json({ ok: true });
  }

  // Delivery is uncertain on transport errors. Keep the short reservation.
  if (result.error === "timeout") return failure(504);
  if (result.error === "network") return failure(502);
  duplicates.set(key, 0);
  if (result.error === "rateLimited") return limited(minute);
  if (result.error === "invalid" || result.error === "tooLong")
    return failure(400);
  return failure(503);
}
