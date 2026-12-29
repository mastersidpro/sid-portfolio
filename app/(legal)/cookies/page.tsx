export const metadata = { title: "Cookie Policy" };

export default function CookiesPage() {
  return (
    <>
      <h1>Cookie Policy</h1>
      <p>This portfolio does not set advertising or analytics cookies.</p>
      <h2>Theme preference</h2>
      <p>
        When you choose light or dark mode, the site saves your choice in your
        browser’s local storage under the key “theme”. Clear this site’s data in
        your browser settings to reset the preference.
      </p>
      <h2>Chat history</h2>
      <p>
        Ask Lexi keeps your conversation in memory while the page is open.
        Closing the chat panel keeps the conversation available. Select “Clear
        conversation” or reload the page to remove it from the browser.
      </p>
      <h2>External links</h2>
      <p>
        When you follow a link to another site or messaging app, that service
        may use its own cookies or storage. Check its settings to manage them.
      </p>
    </>
  );
}
