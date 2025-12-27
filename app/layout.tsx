import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const viewport: Viewport = {
  themeColor: "#0f172a",
};

export const metadata: Metadata = {
  title: "Pump Parade | AI-Powered Crypto Research Tools",
  description:
    "Smarter crypto trading with AI analysis, live signals, price predictions, and market sentiment tracking.",
  keywords: [
    "cryptocurrency analysis",
    "AI crypto predictions",
    "crypto trading signals",
    "technical analysis",
    "bitcoin price prediction",
    "crypto market data",
    "pump fun tokens",
    "DeFi analysis",
    "crypto sentiment analysis",
  ],
  authors: [{ name: "Pump Parade Team" }],
  openGraph: {
    title: "Pump Parade | AI-Powered Crypto Research Tools",
    description:
      "Smarter crypto trading with AI analysis, live signals, price predictions, and market sentiment tracking.",
    url: "https://pumpparade.com/",
    siteName: "Pump Parade",
    type: "website",
    images: [
      {
        url: "https://pumpparade.com/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Pump Parade - AI-Powered Crypto Research Tools",
      },
    ],
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    site: "@PumpParade",
    creator: "@PumpParade",
    title: "Pump Parade | AI-Powered Crypto Research Tools",
    description:
      "Pump Parade is an AI-driven crypto research tools platform built for technical analysis, crypto trading strategies, and real-time market signals.",
    images: ["https://pumpparade.com/og-image.jpg"],
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Pump Parade",
  },
  manifest: "/manifest.json",
  icons: {
    icon: "/favicon.png",
    apple: "/favicon.png",
  },
  other: {
    "msapplication-TileColor": "#0f172a",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://api.coingecko.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://server.pumpparade.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="//www.googletagmanager.com" />
        <link rel="dns-prefetch" href="//pagead2.googlesyndication.com" />
        <link rel="dns-prefetch" href="//fonts.googleapis.com" />
      </head>
      <body className={inter.className}>{children}</body>
    </html>
  );
}

