import { z } from "zod";

import {
  maxHistoryTurns,
  maxMessageLength,
  maxReplyLength,
} from "@/lib/lexi/limits";

export { maxReplyLength };

const message = z.string().trim().min(1).max(maxMessageLength);
const turn = z.strictObject({
  message,
  reply: z.string().trim().min(1).max(maxReplyLength),
});

export const chatSchema = z.strictObject({
  message,
  history: z.array(turn).max(maxHistoryTurns).default([]),
});

export type ChatRequest = z.infer<typeof chatSchema>;
