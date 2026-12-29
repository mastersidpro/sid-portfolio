# Sid Bernadas | Full-Stack Developer

My portfolio covers the web and mobile applications I've built, from accounting and payment systems to EduQuest Kids, a bilingual learning app. Each case study explains my role, the technical decisions I made, and the outcome.

Visitors can explore my work history, download my CV, ask Lexi questions about my experience, or reach me through the contact form.

Built with Next.js 16 App Router, React 19, TypeScript, and Tailwind CSS 4.

## Run locally

Use Node.js 24 and npm. From the repository root, run

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). You can browse the portfolio without credentials. Lexi and contact form delivery each require their own configuration.

## Configure integrations

Add the variables for the features you want to enable to `.env.local` in the repository root. Keep this file out of version control.

| Feature | Environment variables | Configuration |
| --- | --- | --- |
| Lexi | `GEMINI_API_KEY`, `GEMINI_MODEL` | Supply a Gemini API key and a model ID available to that key. |
| Contact form | `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID` | Use a bot token and the positive numeric ID of a private chat with the bot. |
| Site URLs | `SITE_URL` | Set the full public origin, including the scheme, for canonical links and the sitemap. Defaults to the Vercel production URL, then the deployment URL, then `http://localhost:3000`. |
| Analytics | `NEXT_PUBLIC_GA_ID` | Use a GA4 measurement ID (`G-…`) or a Google Tag Manager container ID (`GTM-…`). |
| Search Console | `GOOGLE_SITE_VERIFICATION` | Supply the Google verification meta tag's content value. |

Keep Gemini and Telegram credentials server-side. The Telegram bot token also signs contact form timestamps. See [API safeguards](docs/api-protection.md) for request limits, duplicate handling, and deployment considerations.

## Update the portfolio

| Content | Where to edit |
| --- | --- |
| Profile, contact links, jobs, skills, and projects | [data/portfolio.ts](data/portfolio.ts) |
| Professional project descriptions | [data/professional-work.ts](data/professional-work.ts) |
| Personal projects and the combined case study list | [data/case-studies.ts](data/case-studies.ts) |
| CV download | Replace [public/docs/Sid_CV.pdf](public/docs/Sid_CV.pdf) or update `profile.cv` if the filename changes. |
| Information Lexi can use | Review the public fields selected in [lib/lexi/knowledge.ts](lib/lexi/knowledge.ts). |
| Icons | Edit [skill-icons.json](data/skill-icons.json) or [interface-icons.json](data/interface-icons.json), then run `npm run icons` to regenerate the SVG sprites. |

Each case study's `slug` determines its URL at `/projects/<slug>`. Keep existing slugs stable to preserve shared links.

## Verify changes

```sh
npm run lint
node --test tests/api-protection.test.mjs
npm run build
```

The API tests mock Gemini and Telegram, so they run without credentials, live notifications, or Gemini usage. After the production build finishes, run `npm start` to preview it locally.
