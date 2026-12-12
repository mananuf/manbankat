import Navbar from "@/components/navbar";
import { ThemeProvider } from "@/components/theme-provider";
import { TooltipProvider } from "@/components/ui/tooltip";
import { DATA } from "@/data/resume";
import { cn } from "@/lib/utils";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { NetworkGraph } from "@/components/network-graph";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700"],
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL(DATA.url),
  title: {
    default: `${DATA.name} | ${DATA.headline}`,
    template: `%s | ${DATA.name}`,
  },
  description: DATA.description,
  keywords: [
    "Bankat Mananaf",
    "Mananaf Bankat",
    "backend engineer",
    "protocol engineer",
    "Ethereum",
    "consensus",
    "machine learning",
    "AI",
    "Go",
    "Rust",
    "Nigeria",
  ],
  authors: [{ name: DATA.name, url: DATA.url }],
  openGraph: {
    title: `${DATA.name} | ${DATA.headline}`,
    description: DATA.description,
    url: DATA.url,
    siteName: `${DATA.name}`,
    locale: "en_US",
    type: "profile",
    firstName: "Mananaf",
    lastName: "Bankat",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  twitter: {
    title: `${DATA.name}`,
    card: "summary_large_image",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={cn(
          "min-h-screen bg-background font-sans antialiased relative",
          geist.variable,
          geistMono.variable
        )}
      >
        <ThemeProvider attribute="class" defaultTheme="light">
          <TooltipProvider delayDuration={0}>
            <div className="absolute inset-x-0 top-0 h-[420px] overflow-hidden z-0 print:hidden">
              <NetworkGraph
                className="h-full w-full"
                style={{
                  maskImage: "linear-gradient(to bottom, black 20%, transparent)",
                  WebkitMaskImage: "linear-gradient(to bottom, black 20%, transparent)",
                }}
              />
            </div>
            <div className="relative z-10 max-w-2xl mx-auto py-12 pb-24 sm:py-24 px-6 print:max-w-none print:p-0">
              {children}
            </div>
            <div className="print:hidden"><Navbar /></div>
          </TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
