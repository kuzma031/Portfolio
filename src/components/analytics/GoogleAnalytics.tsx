import Script from "next/script";
import { GOOGLE_ANALYTICS_MEASUREMENT_ID } from "@/lib/site";

export function GoogleAnalytics() {
  const measurementId = GOOGLE_ANALYTICS_MEASUREMENT_ID;

  return (
    <>
      <Script
        async
        src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`}
        strategy="afterInteractive"
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${measurementId}', {
            page_location: window.location.href,
            anonymize_ip: true,
          });
        `}
      </Script>
    </>
  );
}