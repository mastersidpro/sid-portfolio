import { z } from "zod";

import { contactLimits } from "./contact-limits";

function field(label: string, limit: number) {
  return z
    .string()
    .trim()
    .min(1, `Enter ${label}.`)
    .max(limit, `Use at most ${limit} characters.`)
    .refine(
      (value) =>
        !/[\p{Cc}\p{Bidi_Control}]/u.test(value.replace(/[\t\r\n]/g, "")),
      "Remove hidden control characters.",
    );
}

function singleLine(label: string, limit: number) {
  return field(label, limit).regex(
    /^[^\r\n\u2028\u2029]+$/u,
    "Use a single line.",
  );
}

export const contactSchema = z.strictObject({
  name: singleLine("your full name", contactLimits.name),
  email: singleLine("your email address", contactLimits.email).pipe(
    z.email("Enter a valid email address."),
  ),
  subject: singleLine("a subject", contactLimits.subject),
  message: field("a message", contactLimits.message),
});

export type ContactFields = z.infer<typeof contactSchema>;
