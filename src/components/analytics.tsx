'use client';

import Script from 'next/script';

interface AnalyticsProps {
  gaTrackingId?: string;
}

export function Analytics({ gaTrackingId }: AnalyticsProps) {
  if (!gaTrackingId) {
    return null;
  }

  return (
    <>
      <Script
        strategy="afterInteractive"
        src={`https://www.googletagmanager.com/gtag/js?id=${gaTrackingId}`}
      />
      <Script
        id="google-analytics"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${gaTrackingId}', {
              page_view: true,
              anonymize_ip: true
            });
          `,
        }}
      />
    </>
  );
}

export function trackEvent(category: string, action: string, label?: string) {
  if (typeof window !== 'undefined' && (window as any).gtag) {
    (window as any).gtag('event', action, {
      event_category: category,
      event_label: label,
    });
  }
}