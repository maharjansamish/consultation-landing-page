import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

export const metadata: Metadata = {
  title: "Free Digital Marketing Consultation in Nepal | Samish Digital Wave",
  description: "Book a free digital marketing consultation with Samish Digital Wave. Discover practical opportunities to improve your online presence and grow your business in Nepal.",
  openGraph: {
    title: "Free Digital Marketing Consultation in Nepal | Samish Digital Wave",
    description: "Book a free digital marketing consultation with Samish Digital Wave. Discover practical opportunities to improve your online presence and grow your business in Nepal.",
    images: [{ url: "/samish-logo-horizontal-dark.png", alt: "Samish Digital Wave logo" }],
    type: "website",
  },
  twitter: { card: "summary_large_image", title: "Free Digital Marketing Consultation in Nepal | Samish Digital Wave", description: "Book a free digital marketing consultation with Samish Digital Wave.", images: ["/samish-logo-horizontal-dark.png"] },
  icons: { icon: "/samish-icon-512.png" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><head>
    <Script id="mailerLite-universal" strategy="afterInteractive">{`(function(w,d,e,u,f,l,n){w[f]=w[f]||function(){(w[f].q=w[f].q||[]).push(arguments);},l=d.createElement(e),l.async=1,l.src=u,n=d.getElementsByTagName(e)[0],n.parentNode.insertBefore(l,n);})(window,document,'script','https://assets.mailerlite.com/js/universal.js','ml');ml('account','2828533');`}</Script>
    <Script id="meta-pixel" strategy="afterInteractive">{`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','4193606674265728');fbq('track','PageView');`}</Script>
  </head><body>
    {/* eslint-disable-next-line @next/next/no-img-element -- Meta Pixel noscript tracking beacon. */}
    <noscript><img height={1} width={1} style={{ display: "none" }} alt="" src="https://www.facebook.com/tr?id=4193606674265728&ev=PageView&noscript=1" /></noscript>
    {children}
  </body></html>;
}
