import "server-only";

export function limited(delayMs: number) {
  const seconds = Math.max(1, Math.ceil(delayMs / 1000));
  return Response.json(
    { ok: false, error: "Please wait before trying again." },
    {
      status: 429,
      headers: { "Retry-After": String(seconds), "Cache-Control": "no-store" },
    },
  );
}

export function sameOrigin(request: Request) {
  const site = request.headers.get("sec-fetch-site");
  if (site && site !== "same-origin") return false;
  const url = new URL(request.url);
  const host = request.headers.get("host") ?? url.host;
  const protocol = process.env.VERCEL === "1" ? "https:" : url.protocol;
  return request.headers.get("origin") === `${protocol}//${host}`;
}

export async function readJson(
  request: Request,
  maxBytes: number,
): Promise<{ data: unknown } | { status: 400 | 413 | 415 }> {
  const type = request.headers.get("content-type")?.split(";")[0].trim();
  if (type?.toLowerCase() !== "application/json") return { status: 415 };
  if (!request.body) return { status: 400 };
  if (Number(request.headers.get("content-length")) > maxBytes)
    return { status: 413 };

  // Count the stream as well, including requests without Content-Length.
  try {
    const reader = request.body.getReader();
    const buffer = new Uint8Array(maxBytes);
    let size = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      if (size + value.length > maxBytes) {
        await reader.cancel();
        return { status: 413 };
      }
      buffer.set(value, size);
      size += value.length;
    }
    const decoder = new TextDecoder("utf-8", { fatal: true });
    return { data: JSON.parse(decoder.decode(buffer.subarray(0, size))) };
  } catch {
    return { status: 400 };
  }
}
