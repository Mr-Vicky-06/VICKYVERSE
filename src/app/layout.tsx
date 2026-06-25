import type { Metadata } from "next";
import { Inter, Bangers, Fira_Code } from "next/font/google";
import "@/styles/globals.css";
import { LenisProvider } from "@/providers/LenisProvider";
import { Navigation } from "@/components/layout/Navigation";
import { ReadingProgress } from "@/components/layout/ReadingProgress";
import { ComicBackground } from "@/components/layout/ComicBackground";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { ComicFX } from "@/components/ui/ComicFX";

const inter = Inter({ 
  subsets: ["latin"], 
  variable: "--font-inter" 
});

const bangers = Bangers({ 
  weight: "400", 
  subsets: ["latin"], 
  variable: "--font-bangers" 
});

const firaCode = Fira_Code({ 
  subsets: ["latin"], 
  variable: "--font-fira-code" 
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://vickyverse.com";

export const metadata: Metadata = {
  title: "VICKYVERSE",
  description: "The Interactive Developer Comic Universe",
  keywords: ["portfolio", "comic", "developer", "frontend", "engineer"],
  authors: [{ name: "Vicky" }],
  creator: "Vicky",
  publisher: "VICKYVERSE",
  robots: "index, follow",
  metadataBase: new URL(siteUrl),
  openGraph: {
    title: "VICKYVERSE",
    description: "The Interactive Developer Comic Universe",
    url: siteUrl,
    siteName: "VICKYVERSE",
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630 }],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "VICKYVERSE",
    description: "The Interactive Developer Comic Universe",
    images: ["/twitter-image.png"],
  },
  icons: {
    icon: "/icon.png",
    shortcut: "/favicon.ico",
    apple: "/apple-icon.png",
  },
  manifest: "/manifest.webmanifest",
};

export const viewport = {
  themeColor: "#E53935",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${bangers.variable} ${firaCode.variable}`}>
      <body className="antialiased min-h-screen bg-deep-blue text-comic-white selection:bg-golden-yellow selection:text-ink-black overflow-x-hidden">
        <LenisProvider>
          <CustomCursor />
          <ComicFX />
          <ComicBackground />
          <Navigation />
          <ReadingProgress />
          {children}
        </LenisProvider>
      </body>
    </html>
  );
}
