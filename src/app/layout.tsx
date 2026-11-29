import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "sonner";
import SessionProvider from "@/components/providers/SessionProvider";
import CmsHeroSwap from "@/components/shared/CmsHeroSwap";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Nepal Guide Treks & Expedition (P) Ltd. | Premium Himalayan Adventures",
    template: "%s | Nepal Guide Treks & Expedition (P) Ltd.",
  },
  description:
    "Discover the Himalayas with Nepal's premier trekking and expedition company. Expert guides, personalized itineraries, and unforgettable adventures in Everest, Annapurna, and beyond.",
  keywords: [
    "Nepal trekking",
    "Everest Base Camp",
    "Annapurna Circuit",
    "Himalayan expeditions",
    "peak climbing Nepal",
    "Nepal tours",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body className="min-h-screen bg-cream font-body antialiased">
        <SessionProvider>
          {children}
          <CmsHeroSwap />
          <Toaster position="top-right" richColors />
        </SessionProvider>
      </body>
    </html>
  );
}
