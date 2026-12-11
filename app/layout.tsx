import type { Metadata, Viewport } from "next";
import { Anton, Manrope, Playfair_Display } from "next/font/google";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import Providers from "@/components/Providers";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MobileOrderBar from "@/components/MobileOrderBar";
import CartDrawer from "@/components/CartDrawer";
import JsonLd from "@/components/JsonLd";
import HideOnAdmin from "@/components/HideOnAdmin";
import { restaurantSchema } from "@/lib/structured-data";
import { siteUrl } from "@/lib/site";

const anton = Anton({ subsets: ["latin"], weight: "400", variable: "--font-anton", display: "swap" });
const playfair = Playfair_Display({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "One West Kitchen | Downtown Reno Comfort Food & Peruvian-Inspired Eats",
    template: "%s | One West Kitchen Reno",
  },
  description:
    "One West Kitchen serves restaurant-quality food to go in downtown Reno's Riverwalk District: beef saltado, smash burgers, Philly cheesesteaks, shrimp alfredo and loaded smashed fries. Order pickup online or grab a seat inside.",
  keywords: [
    "One West Kitchen Reno",
    "restaurants in downtown Reno",
    "best burgers in Reno",
    "Peruvian-inspired food Reno",
    "beef saltado Reno",
    "cheesesteak Reno",
    "downtown Reno takeout",
    "lunch in downtown Reno",
    "comfort food Reno Nevada",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "One West Kitchen",
    locale: "en_US",
    url: siteUrl,
    title: "One West Kitchen — Quality Food. Lasting Experiences.",
    description: "American comfort food and Peruvian-inspired specialties in downtown Reno. Proudly serving the 775.",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "One West Kitchen beef saltado" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "One West Kitchen — Downtown Reno",
    description: "American comfort food & Peruvian-inspired specialties. Proudly serving the 775.",
    images: ["/og.jpg"],
  },
  robots: { index: true, follow: true },
  verification: process.env.GOOGLE_SITE_VERIFICATION
    ? { google: process.env.GOOGLE_SITE_VERIFICATION }
    : undefined,
};

export const viewport: Viewport = {
  themeColor: "#141414",
  width: "device-width",
  initialScale: 1,
};

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${anton.variable} ${playfair.variable} ${manrope.variable}`}>
      <body className="bg-char text-offwhite">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-flame focus:px-5 focus:py-3 focus:text-char"
        >
          Skip to content
        </a>
        <Providers>
          <Navbar />
          <main id="main">{children}</main>
          <HideOnAdmin>
            <Footer />
          </HideOnAdmin>
          <MobileOrderBar />
          <CartDrawer />
        </Providers>
        <div className="grain" aria-hidden="true" />
        <JsonLd data={restaurantSchema()} />
        <Analytics />
        {GA_ID ? (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
            <Script id="ga" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}');`}
            </Script>
          </>
        ) : null}
      </body>
    </html>
  );
}
