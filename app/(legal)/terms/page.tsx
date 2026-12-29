import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  "/terms",
  "Terms of Use",
  "Guidelines for sharing portfolio links, downloading Sid Bernadas’s CV, and reusing project materials.",
);

export default function TermsPage() {
  return (
    <>
      <h1>Terms of Use</h1>
      <p>
        This portfolio presents my experience and project work. You’re welcome
        to share links to the site and download my CV for professional review.
      </p>
      <h2>Project materials</h2>
      <p>
        Please ask before reusing project descriptions, designs or screenshots.
        Some materials belong to clients or other creators and may require their
        permission.
      </p>
      <h2>Contact and chat</h2>
      <p>
        Use the contact form and Ask Lexi for genuine inquiries. Please avoid
        spam, disruptive automated requests and sharing anyone else’s private
        information.
      </p>
      <h2>Availability and project estimates</h2>
      <p>
        Lexi generates replies using AI and can make mistakes. Confirm my
        availability, rates and project timelines directly with me before making
        plans.
      </p>
    </>
  );
}
