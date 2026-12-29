import "server-only";

import { createHmac, randomBytes } from "node:crypto";
import { isIP } from "node:net";

// Local safeguards only. Each warm function instance has independent state.
const maxKeys = 4096;
const salt = randomBytes(32);

export function fingerprint(value: unknown) {
  return createHmac("sha256", salt).update(JSON.stringify(value)).digest("hex");
}

export function clientKey(request: Request) {
  // Only trust the forwarding header when Vercel controls the ingress.
  const ip = request.headers.get("x-forwarded-for")?.trim();
  return process.env.VERCEL === "1" && ip && isIP(ip)
    ? fingerprint(ip)
    : "shared";
}

function remember<T>(map: Map<string, T>, key: string, value: T) {
  map.delete(key);
  if (map.size >= maxKeys) map.delete(map.keys().next().value!);
  map.set(key, value);
}

export function slidingWindow(limit: number, durationMs: number) {
  const visits = new Map<string, number[]>();
  return (key: string) => {
    const now = Date.now();
    const recent = (visits.get(key) ?? []).filter(
      (time) => time > now - durationMs,
    );
    if (recent.length >= limit) return recent[0] + durationMs - now;
    recent.push(now);
    remember(visits, key, recent);
    return 0;
  };
}

export function cooldowns() {
  const expires = new Map<string, number>();
  return {
    remaining(key: string) {
      return Math.max(0, (expires.get(key) ?? 0) - Date.now());
    },
    set(key: string, durationMs: number) {
      if (durationMs > 0) remember(expires, key, Date.now() + durationMs);
      else expires.delete(key);
    },
  };
}
