export async function prepareForm() {
  try {
    const response = await fetch("/api/contact", {
      headers: { "X-Contact-Form": "1" },
      cache: "no-store",
      signal: AbortSignal.timeout(8_000),
    });
    if (!response.ok) return { response };
    const { token, waitMs, ttlMs } = await response.json();
    if (
      typeof token !== "string" ||
      !Number.isFinite(waitMs) ||
      !Number.isFinite(ttlMs)
    ) {
      return null;
    }
    const now = Date.now();
    return { token, readyAt: now + waitMs, expires: now + ttlMs - 30_000 };
  } catch {
    // A failed preparation can be retried on submit.
    return null;
  }
}
