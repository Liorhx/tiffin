import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Fraunces } from "next/font/google";
import "./globals.css";
import { SITE_CONFIG } from "@/data/tiffinConfig";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#C85A17",
};

const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: `${SITE_CONFIG.brandName} — Homemade Tiffin Service Across Haryana`,
  description:
    "Fresh, hygienic, pure-veg home-cooked tiffin delivery across Gurugram, Faridabad, Rohtak, Hisar, Panipat, Karnal, Sonipat, Ambala, Panchkula & Kurukshetra. Call or WhatsApp to start today.",
  openGraph: {
    title: `${SITE_CONFIG.brandName} — Homemade Tiffin Service Across Haryana`,
    description:
      "Check your Haryana city or sector on our interactive delivery map and book pure-veg homestyle tiffins via Call or WhatsApp.",
    type: "website",
    locale: "en_IN",
    images: [{ url: "/images/hero-thali.webp", width: 1200, height: 675 }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${fraunces.variable} scroll-smooth antialiased`}
    >
      <head>
        <link rel="dns-prefetch" href="https://a.basemaps.cartocdn.com" />
        <link rel="dns-prefetch" href="https://b.basemaps.cartocdn.com" />
        <link rel="dns-prefetch" href="https://c.basemaps.cartocdn.com" />
        <link
          rel="preconnect"
          href="https://a.basemaps.cartocdn.com"
          crossOrigin="anonymous"
        />
      </head>
      <body className="min-h-screen bg-[#FBF7F0] text-[#241A13] font-sans selection:bg-[#C85A17]/20 selection:text-[#241A13]">
        {children}
      </body>
    </html>
  );
}
