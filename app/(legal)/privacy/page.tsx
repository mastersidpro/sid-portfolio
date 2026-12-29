import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  "/privacy",
  "Privacy Policy",
  "How Sid Bernadas’s portfolio handles contact form submissions, Ask Lexi conversations, and analytics data.",
);

export default function PrivacyPage() {
  return (
    <>
      <h1>Privacy Policy</h1>
      <p>You can browse my portfolio without creating an account.</p>
      <h2>Analytics</h2>
      <p>
        I use Google Analytics 4 through Google Tag Manager to understand which
        pages visitors view and how they interact with the portfolio. Google
        receives information such as page URLs, browser and device details,
        and interactions like link clicks and downloads.
      </p>
      <h2>Contact form</h2>
      <p>
        When you submit the form, the site sends your name, email address,
        subject and message to me through Telegram so I can respond. Please
        leave out passwords, financial details and confidential project data.
      </p>
      <h2>Ask Lexi</h2>
      <p>
        The site sends your message and recent conversation history to Google
        Gemini to generate a reply. Clearing the chat removes the conversation
        from this page. It does not retract messages already sent to Google.
      </p>
      <h2>Spam prevention</h2>
      <p>
        To limit repeated requests, the server temporarily stores identifiers
        derived from submissions and, when available on Vercel, your IP address.
      </p>
      <h2>Your information</h2>
      <p>
        To ask about a message you sent or request a correction or deletion,
        contact me using the address below. Telegram and Google also process
        information under their own policies.
      </p>
    </>
  );
}
