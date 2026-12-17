import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";
import ChatWidget from "./ChatWidget";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ForConnect - AI voice agent",
  description: "AI telefoonassistent voor fysiopraktijken. Geen gemiste oproepen meer.",
  icons: {
    icon: "/favicon_new.ico",
  },
  openGraph: {
    title: "ForConnect - AI voice agent",
    description: "AI telefoonassistent voor fysiopraktijken. Geen gemiste oproepen meer.",
    url: "https://forconnect.nl",
    siteName: "ForConnect",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "ForConnect - AI voice agent",
      },
    ],
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="nl" suppressHydrationWarning>
      <body
        className={`${inter.variable} antialiased bg-background text-foreground`}
      >
        <Providers>{children}</Providers>
        <ChatWidget />
      </body>
    </html>
  );
}