# Portfolio API safeguards

The two POST routes require same-origin browser requests with JSON. Origin checks reduce cross-site browser abuse. Scripts can set those headers, so the checks cannot authenticate a person.

## Local policies

| Route | Rolling per-client limits | Per-instance provider budget |
| --- | --- | --- |
| POST /api/lexi/chat | 3 requests per 10 seconds and 12 per minute | 60 generations per minute |
| GET and POST /api/contact | 20 requests combined per minute, including form preparation | 15 notification attempts per minute |
| POST /api/contact | 3 validated, distinct attempts per 10 minutes | Shares the notification budget |

A generation can include one SDK retry on a temporary 502 or 503. Additional attempts from the same client with identical chat content and history are blocked while pending for up to 60 seconds, then for 10 seconds after success. Gemini quota errors pause new generations on that instance for the provider delay (up to 24 hours, default one minute).

On first interaction the form requests a signed timestamp from GET /api/contact. The POST must include an empty website field and a valid timestamp aged two seconds to two hours. Clients can wait or reuse a valid timestamp. These checks deter simple bots. They are not proof of human interaction.

Contact deduplication uses the trimmed email (case insensitive), subject and message, normalizing line endings. A process-local keyed digest keeps contact content out of the limiter. Concurrent requests share a 30-second reservation. A confirmed delivery extends suppression to 10 minutes. Transport failures retain the short reservation because delivery may have occurred. Explicit provider rejection releases it. There is no automatic resend. A 429 includes Retry-After in seconds.

## Vercel deployment considerations

Counters are bounded to 4,096 keys per map. They reset on eviction, instance replacement and redeployment. Parallel instances and regions can each accept requests independently. This does not guarantee exactly-once delivery or a global spending cap.

The app trusts the [Vercel forwarding header](https://vercel.com/docs/headers/request-headers) only with VERCEL=1 and a single valid IP. Outside Vercel, requests share a fallback bucket. Shared networks can affect unrelated visitors. Rotating IPs can evade individual limits.

For shared enforcement across instances in a region, consider [Vercel WAF rate limiting](https://vercel.com/docs/vercel-firewall/vercel-waf/rate-limiting). No rules were provisioned. Check plan allowances and billing before enabling any rule.

- With one rule, match POST requests to either API path and apply a fixed window of 15 requests per IP per minute with the 429 action.
- With separate rules available, consider 12 chat requests per minute and 6 contact POSTs per 10 minutes per IP. Firewall counters include malformed submissions and retries. Monitor legitimate traffic and adjust as needed.

WAF counters are regional and do not deduplicate message bodies. A strongly consistent shared store with atomic reservations would provide stronger coordination but adds external infrastructure and conflicts with the current no-database constraint.

## Regression tests

Run `node --test tests/api-protection.test.mjs` with Node 24. The suite mocks both providers and advances the clock. It does not send notifications or consume Gemini quota.
