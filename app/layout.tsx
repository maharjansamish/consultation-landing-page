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
    <Script id="sender-universal" strategy="afterInteractive">{`(function (s, e, n, d, er) { s['Sender'] = er; s[er] = s[er] || function () { (s[er].q = s[er].q || []).push(arguments) }, s[er].l = 1 * new Date(); s[er].on = function(event, callback) { s[er].listeners = s[er].listeners || {}; (s[er].listeners[event] = s[er].listeners[event] || []).push(callback); }; var a = e.createElement(n), m = e.getElementsByTagName(n)[0]; a.async = 1; a.src = d; m.parentNode.insertBefore(a, m); })(window, document, 'script', 'https://cdn.sender.net/accounts_resources/universal.js', 'sender'); sender('5f5ea44fdc8766');`}</Script>
    <Script id="meta-pixel" strategy="afterInteractive">{`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','4193606674265728');fbq('track','PageView');`}</Script>
  </head><body>
    {/* eslint-disable-next-line @next/next/no-img-element -- Meta Pixel noscript tracking beacon. */}
    <noscript><img height={1} width={1} style={{ display: "none" }} alt="" src="https://www.facebook.com/tr?id=4193606674265728&ev=PageView&noscript=1" /></noscript>
    {children}
  </body></html>;
}
