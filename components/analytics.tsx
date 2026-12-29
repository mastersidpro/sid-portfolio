import Script from "next/script";

export function Analytics() {
  const id = process.env.NEXT_PUBLIC_GA_ID?.trim();
  if (!id) return null;

  // The container owns GA4 configuration and history-based page views.
  if (/^GTM-[A-Z0-9]+$/.test(id)) {
    return (
      <>
        <Script id="gtm-init">
          {`window.dataLayer = window.dataLayer || [];
            window.dataLayer.push({'gtm.start': Date.now(), event: 'gtm.js'});`}
        </Script>
        <Script src={`https://www.googletagmanager.com/gtm.js?id=${id}`} />
      </>
    );
  }

  if (!/^G-[A-Z0-9]+$/.test(id)) return null;

  return (
    <>
      <Script id="ga4-init">
        {`window.dataLayer = window.dataLayer || [];
          function gtag(){window.dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${id}');`}
      </Script>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${id}`} />
    </>
  );
}
