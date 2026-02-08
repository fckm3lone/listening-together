import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Providers from "./providers";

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
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
