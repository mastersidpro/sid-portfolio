import { useEffect, useRef, useState } from "react";
import { retryMessage } from "@/lib/retry";
import { maxHistoryTurns, maxReplyLength } from "@/lib/lexi/limits";
import type { ChatRequest } from "@/lib/validations/chat.schema";

function errorMessage(status: number) {
  switch (status) {
    case 400:
    case 413:
      return "That message couldn't be sent. Try a shorter question.";
    case 502:
      return "Lexi couldn't answer that. Try rephrasing your question.";
    case 504:
      return "Lexi took too long to respond. Please try again.";
    default:
      return "Lexi is temporarily unavailable. Please try again later.";
  }
}

export function useLexi() {
  const [history, setHistory] = useState<ChatRequest["history"]>([]);
  const [draft, setDraft] = useState("");
  const [pending, setPending] = useState("");
  const [error, setError] = useState("");
  const request = useRef<AbortController | null>(null);

  useEffect(() => () => request.current?.abort(), []);

  function clear() {
    request.current?.abort();
    request.current = null;
    setHistory([]);
    setPending("");
    setDraft("");
    setError("");
  }

  async function send(text: string) {
    const message = text.trim();
    if (!message || request.current) return;

    const controller = new AbortController();
    request.current = controller;
    setPending(message);
    setDraft("");
    setError("");

    const timeout = AbortSignal.timeout(60_000);
    try {
      const response = await fetch("/api/lexi/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message,
          history: history.slice(-maxHistoryTurns),
        }),
        signal: AbortSignal.any([controller.signal, timeout]),
      });
      const reply = response.ok ? (await response.json())?.reply : null;
      if (controller.signal.aborted) return;

      if (
        typeof reply !== "string" ||
        !reply.trim() ||
        reply.length > maxReplyLength
      ) {
        if (response.status === 429) {
          const reason =
            response.headers.get("X-Lexi-Limit") === "quota"
              ? "Lexi has reached her AI usage quota."
              : "Lexi is busy right now.";
          setError(`${reason} ${retryMessage(response)}`);
        } else {
          setError(errorMessage(response.status));
        }
        setDraft(message);
        return;
      }
      setHistory((previous) => [...previous, { message, reply }]);
    } catch {
      if (controller.signal.aborted) return;
      setError(
        timeout.aborted
          ? errorMessage(504)
          : "Couldn't reach Lexi. Check your connection and try again.",
      );
      setDraft(message);
    } finally {
      if (request.current === controller) {
        request.current = null;
        setPending("");
      }
    }
  }

  return { history, draft, setDraft, pending, error, send, clear };
}
