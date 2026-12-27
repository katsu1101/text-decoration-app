import {siteMeta}          from "@/lib/siteMetadata";
import {Metadata}          from "next";
import {Geist, Geist_Mono} from "next/font/google";
import "./globals.css";
import React               from "react";

export const metadata: Metadata = {
  title: {
    default: siteMeta.name,
    template: `%s | ${siteMeta.name}`,
  },
  description: siteMeta.description,
  metadataBase: new URL(siteMeta.url),
  alternates: {
    canonical: "./",
  },
  keywords: siteMeta.keywords,
  manifest: `${siteMeta.basePath}/manifest.json`,

  // ✅ icons（favicon）
  icons: {
    icon: [
      {url: `${siteMeta.basePath}/favicon-16x16.png`, sizes: "16x16", type: "image/png"},
      {url: `${siteMeta.basePath}/favicon-32x32.png`, sizes: "32x32", type: "image/png"},
    ],
    apple: [
      {url: `${siteMeta.basePath}/icon-192x192.png`, sizes: "192x192", type: "image/png"},
    ],
  },

  openGraph: {
    title: siteMeta.name,
    description: siteMeta.description,
    url: siteMeta.url,
    siteName: siteMeta.name,
    locale: "ja_JP",
    type: "website",
    images: [
      {
        url: `${siteMeta.url}og-image.png`,
        width: 1200,
        height: 630,
        alt: siteMeta.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@katsu1101",
    creator: "@katsu1101",
    title: siteMeta.name,
    description: siteMeta.description,
    images: [`${siteMeta.url}og-image.png`],
  },
};

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function RootLayout({children}: { children: React.ReactNode }) {

  return (
    <html lang="ja">
    <body
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
    >
    {children}
    </body>
    </html>
  );
}
