import type { Metadata } from "next";
import { Inter, Playfair_Display, Great_Vibes } from "next/font/google";
import "./globals.css";
import { weddingConfig } from "@/data/config";

// Font configurations
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const greatVibes = Great_Vibes({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-great-vibes",
  display: "swap",
});

// Metadata for SEO and social sharing
export const metadata: Metadata = {
  title: weddingConfig.meta.title,
  description: weddingConfig.meta.description,
  keywords: [
    "wedding invitation",
    "wedding",
    weddingConfig.couple.bride,
    weddingConfig.couple.groom,
    "RSVP",
  ],
  authors: [
    { name: `${weddingConfig.couple.bride} & ${weddingConfig.couple.groom}` },
  ],
  creator: `${weddingConfig.couple.bride} & ${weddingConfig.couple.groom}`,
  openGraph: {
    type: "website",
    title: weddingConfig.meta.title,
    description: weddingConfig.meta.description,
    images: [
      {
        url: weddingConfig.meta.image,
        width: 1200,
        height: 630,
        alt: `${weddingConfig.couple.bride} & ${weddingConfig.couple.groom} Wedding`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: weddingConfig.meta.title,
    description: weddingConfig.meta.description,
    images: [weddingConfig.meta.image],
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  viewport: {
    width: "device-width",
    initialScale: 1,
    maximumScale: 5,
  },
  themeColor: "#fffef9",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} ${greatVibes.variable}`}
    >
      <body className={`${inter.className} overflow-x-hidden`}>{children}</body>
    </html>
  );
}
