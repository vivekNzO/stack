import type { Metadata } from "next";
import Script from "next/script";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { AdSlot } from "@/components/AdSlot";
import { CookieBanner } from "@/components/CookieBanner";
import { Footer } from "@/components/Footer";
import { SkipLink } from "@/components/SkipLink";
import { ToastProvider } from "@/components/Toast";

const adsenseClientId = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID;

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "SakuraStack Jobs",
  description: "Find your dream job",
};

export const viewport = {
  themeColor: "#22c55e",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={plusJakarta.variable}>
      {adsenseClientId && (
        <Script
          src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsenseClientId}`}
          strategy="lazyOnload"
          crossOrigin="anonymous"
        />
      )}
      <body className="font-sans antialiased min-h-screen bg-gradient-page text-gray-900">
        <ToastProvider>
        <SkipLink />
        <Header />
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <AdSlot placement="header" />
        </div>
        <div id="main-content" tabIndex={-1}>
          {children}
        </div>
        <Footer />
        <CookieBanner />
        </ToastProvider>
      </body>
    </html>
  );
}
