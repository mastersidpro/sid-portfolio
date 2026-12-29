import assert from "node:assert/strict";
import { registerHooks } from "node:module";
import { beforeEach, test } from "node:test";

// Node 24 runs the route sources directly. Resolve Next's server marker and
// the project's TS imports without a test framework or a development server.
const root = new URL("../", import.meta.url);
const hooks = registerHooks({
  resolve(specifier, context, next) {
    if (specifier === "server-only")
      return { shortCircuit: true, url: "data:text/javascript,export{}" };
    if (specifier.startsWith("@/"))
      return next(new URL(specifier.slice(2) + ".ts", root).href, context);
    if (context.parentURL?.endsWith(".ts") && specifier.startsWith("."))
      return next(specifier + ".ts", context);
    return next(specifier, context);
  },
});
Object.assign(process.env, {
  VERCEL: "1",
  GEMINI_MODEL: "test",
  GEMINI_API_KEY: "test-key",
  TELEGRAM_BOT_TOKEN: "123:sample",
  TELEGRAM_CHAT_ID: "123",
});
const contact = await import("../app/api/contact/route.ts");
const chat = await import("../app/api/lexi/chat/route.ts");
hooks.deregister();

const origin = "https://example.org";
const visitor = "192.0.2.1";
const headers = {
  origin,
  "content-type": "application/json",
  "x-forwarded-for": visitor,
};
const fields = {
  name: "Tester",
  email: "test@example.org",
  subject: "Hello",
  message: "Test message",
  website: "",
};
const minute = 60000;
let now = Date.now();
let requests, status, retryDelay;
beforeEach((t) => {
  now += 20 * minute;
  t.mock.method(Date, "now", () => now);
  requests = [];
  retryDelay = undefined;
  status = 200;
  t.mock.method(globalThis, "fetch", async (url, init) => {
    requests.push(JSON.parse(init.body));
    if (status === 0) throw Error("transport failure");
    if (status !== 200)
      return Response.json(
        {
          error: {
            code: status,
            message: "private details",
            details: [{ retryDelay }],
          },
        },
        { status },
      );
    if (String(url).startsWith("https://api.telegram.org/"))
      return Response.json({
        ok: true,
        result: { message_id: 1, chat: { type: "private", id: 123 } },
      });
    return Response.json({
      candidates: [
        {
          finishReason: "STOP",
          content: { role: "model", parts: [{ text: "reply" }] },
        },
      ],
    });
  });
});

function post(route, data, extra = {}) {
  return route.POST(
    new Request(origin, {
      method: "POST",
      headers: { ...headers, ...extra },
      body: JSON.stringify(data),
    }),
  );
}

async function form(age = 2100) {
  const response = contact.GET(
    new Request(origin, { headers: { ...headers, "x-contact-form": "1" } }),
  );
  const { token } = await response.json();
  now += age;
  return { ...fields, token };
}

function limited(response, seconds) {
  assert.equal(response.status, 429);
  assert.equal(response.headers.get("retry-after"), String(seconds));
}

test("both routes enforce browser origin and streaming byte limits", async () => {
  for (const [route, limit] of [
    [contact, 24],
    [chat, 64],
  ]) {
    for (const value of ["null", "https://other.example.org", ""]) {
      assert.equal((await post(route, {}, { origin: value })).status, 403);
    }
    assert.equal(
      (await post(route, {}, { "sec-fetch-site": "cross-site" })).status,
      403,
    );
    assert.equal((await post(route, "x".repeat(limit * 1024))).status, 413);
    assert.equal(
      (await post(route, {}, { "content-type": "text/plain" })).status,
      415,
    );
  }
  assert.equal(requests.length, 0);
});

test("contact rejects honeypot, fast, expired, forged and invalid submissions", async () => {
  const data = await form(0);
  assert.equal((await post(contact, data)).status, 400);
  now += 3000;
  for (const change of [
    { website: "spam" },
    { token: undefined },
    { token: now - 5000 + data.token.slice(13) },
    { email: "invalid" },
    { extra: 1 },
    { message: "x".repeat(3001) },
  ]) {
    assert.equal((await post(contact, { ...data, ...change })).status, 400);
  }
  now += 121 * minute;
  assert.equal((await post(contact, data)).status, 400);
  assert.equal(requests.length, 0);
});

test("concurrent and delivered duplicates, distinct submissions and reset", async () => {
  const data = await form();
  const results = await Promise.all([post(contact, data), post(contact, data)]);
  assert.deepEqual(results.map((r) => r.status).sort(), [200, 429]);
  limited(
    await post(contact, { ...data, email: data.email.toUpperCase() }),
    600,
  );
  assert.equal(requests.length, 1);
  for (const message of ["second", "third"])
    assert.equal((await post(contact, { ...data, message })).status, 200);
  limited(await post(contact, { ...data, message: "fourth" }), 600);
  now += 600000;
  assert.equal((await post(contact, data)).status, 200);
  assert.equal(requests.length, 4);
});

test("rejected delivery permits retry, unknown delivery has a short hold", async () => {
  const data = await form();
  status = 403;
  const failure = await post(contact, data);
  assert.equal(failure.status, 503);
  assert.deepEqual(await failure.json(), { ok: false });
  status = 0;
  assert.equal((await post(contact, data)).status, 502);
  limited(await post(contact, data), 30);
  now += 30000;
  status = 200;
  assert.equal((await post(contact, data)).status, 200);
});

test("chat deduplication respects context, burst limit and IP isolation", async () => {
  const data = { message: "Tell me more" };
  assert.equal((await post(chat, data)).status, 200);
  limited(await post(chat, data), 10);
  const history = [{ message: "prior", reply: "answer" }];
  assert.equal((await post(chat, { ...data, history })).status, 200);
  assert.deepEqual(
    requests[1].contents.map((c) => c.role),
    ["user", "model", "user"],
  );
  limited(await post(chat, { message: "another" }), 10);
  assert.equal(
    (await post(chat, data, { "x-forwarded-for": "192.0.2.2" })).status,
    200,
  );
  now += 10000;
  assert.equal((await post(chat, data)).status, 200);
  assert.equal(requests.length, 4);
});

test("chat rolling minute limit resets", async () => {
  for (let i = 0; i < 12; i++) {
    assert.equal((await post(chat, { message: String(i) })).status, 200);
    now += 4000;
  }
  const throttled = await post(chat, { message: "next" });
  limited(throttled, 12);
  assert.equal(throttled.headers.has("X-Lexi-Limit"), false);
  now += 12000;
  assert.equal((await post(chat, { message: "next" })).status, 200);
});

test("Gemini quota pauses further provider calls and recovers", async () => {
  status = 429;
  limited(await post(chat, { message: "first" }), 60);
  status = 200;
  limited(await post(chat, { message: "second" }), 60);
  assert.equal(requests.length, 1);
  now += minute;
  assert.equal((await post(chat, { message: "second" })).status, 200);
});

test("long provider cooldowns are honored without exposing quota details", async () => {
  status = 429;
  retryDelay = "57787s";
  const response = await post(chat, { message: "test" });
  limited(response, 57787);
  assert.equal(response.headers.get("X-Lexi-Limit"), "quota");
  // A burst of retries must never shorten the provider's cooldown.
  for (let i = 0; i < 3; i++) {
    const retry = await post(chat, { message: "retry" });
    limited(retry, 57787);
    assert.equal(retry.headers.get("X-Lexi-Limit"), "quota");
  }
  assert(!(await response.text()).includes("private details"));
  now += minute;
  limited(await post(chat, { message: "again" }), 57727);
  assert.equal(requests.length, 1);
  now += 57727000;
  status = 200;
  assert.equal((await post(chat, { message: "again" })).status, 200);
});

test("chat history, fields and message limits are strictly enforced", async () => {
  for (const data of [
    { message: "x".repeat(1001) },
    { message: "ok", history: Array(5).fill({ message: "a", reply: "b" }) },
    { message: "ok", role: "system" },
  ])
    assert.equal((await post(chat, data)).status, 400);
  assert.equal(requests.length, 0);
});

test("contact field boundaries are enforced before Telegram delivery", async () => {
  const data = await form();
  const maximum = {
    ...data,
    name: "n".repeat(100),
    email:
      "a".repeat(64) +
      "@" +
      ("b".repeat(62) + ".").repeat(2) +
      "c".repeat(59) +
      ".org",
    subject: "s".repeat(150),
    message: "m".repeat(3000),
  };
  assert.equal(maximum.email.length, 254);
  for (const field of ["name", "email", "subject", "message"]) {
    for (const value of [" ", "x" + maximum[field]]) {
      assert.equal(
        (await post(contact, { ...maximum, [field]: value })).status,
        400,
      );
    }
  }
  assert.equal(requests.length, 0);
  assert.equal((await post(contact, maximum)).status, 200);
  assert.equal(requests.length, 1);
});
