import type { Metadata } from "next";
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

export const metadata: Metadata = {
  title: `${SITE_CONFIG.brandName} — Homemade Tiffin Service Across Haryana`,
  description:
    "Fresh, hygienic, pure-veg home-cooked tiffin delivery across Gurugram, Faridabad, Rohtak, Hisar, Panipat, Karnal, Sonipat, Ambala, Panchkula & Kurukshetra. Call or WhatsApp to start today.",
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
      <body className="min-h-screen bg-[#FBF7F0] text-[#241A13] font-sans selection:bg-[#C85A17]/20 selection:text-[#241A13]">
        {children}
      </body>
    </html>
  );
}
