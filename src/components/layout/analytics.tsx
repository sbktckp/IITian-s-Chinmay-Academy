import Script from "next/script";

const safe = (value: string | undefined) => (value && /^[\w\-/]+$/.test(value) ? value : null);

/** Google Ads and Meta Pixel load only when their ids are set (production). */
export function Analytics() {
  const gtag = safe(process.env.NEXT_PUBLIC_GTAG_ID);
  const pixel = safe(process.env.NEXT_PUBLIC_FB_PIXEL_ID);
  return (
    <>
      {gtag && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${gtag}`} strategy="afterInteractive" />
          <Script id="gtag-init" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}window.gtag=gtag;gtag('js',new Date());gtag('config','${gtag}');`}
          </Script>
        </>
      )}
      {pixel && (
        <Script id="fb-pixel" strategy="afterInteractive">
          {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${pixel}');fbq('track','PageView');`}
        </Script>
      )}
    </>
  );
}
