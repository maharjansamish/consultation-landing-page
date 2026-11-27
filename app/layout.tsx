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
  return <html lang="en"><head><Script id="mailerLite-universal" strategy="afterInteractive">{`(function(w,d,e,u,f,l,n){w[f]=w[f]||function(){(w[f].q=w[f].q||[]).push(arguments);},l=d.createElement(e),l.async=1,l.src=u,n=d.getElementsByTagName(e)[0],n.parentNode.insertBefore(l,n);})(window,document,'script','https://assets.mailerlite.com/js/universal.js','ml');ml('account','2828533');`}</Script></head><body>{children}</body></html>;
}
