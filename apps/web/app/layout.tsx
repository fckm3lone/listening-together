import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Providers from "./providers";
import Script from "next/script";

export const metadata: Metadata = {
  title: "Stereo Tunes",
  description:
    "Listen to music together in sync with chat, reactions, shared queue, and session highlights.",
  metadataBase: new URL("https://stereo-tunes.ru"),
  openGraph: {
    title: "Stereo Tunes",
    description:
      "Listen to music together in sync with chat, reactions, shared queue, and session highlights.",
    type: "website",
    siteName: "Stereo Tunes",
    images: [
      {
        url: "/og-bg.png",
        alt: "Stereo Tunes",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Stereo Tunes",
    description:
      "Listen to music together in sync with chat, reactions, shared queue, and session highlights.",
    images: ["/og-bg.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Script id="yandex-metrika" strategy="afterInteractive">
          {`
            (function(m,e,t,r,i,k,a){
                m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
                m[i].l=1*new Date();
                for (var j = 0; j < document.scripts.length; j++) {if (document.scripts[j].src === r) { return; }}
                k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)
            })(window, document,'script','https://mc.yandex.ru/metrika/tag.js?id=106755723', 'ym');

            ym(106755723, 'init', {ssr:true, webvisor:true, clickmap:true, ecommerce:"dataLayer", referrer: document.referrer, url: location.href, accurateTrackBounce:true, trackLinks:true});
          `}
        </Script>
        <noscript>
          <div>
            <img
              src="https://mc.yandex.ru/watch/106755723"
              style={{ position: "absolute", left: "-9999px" }}
              alt=""
            />
          </div>
        </noscript>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
