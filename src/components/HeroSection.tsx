"use client";

import Image from "next/image";
import {
  CheckCircle2,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { SITE_CONFIG, ServiceCity, getWhatsAppUrl } from "@/data/tiffinConfig";

interface HeroSectionProps {
  selectedCity: ServiceCity | null;
}

export default function HeroSection({ selectedCity }: HeroSectionProps) {
  const waUrl = getWhatsAppUrl(
    selectedCity
      ? `Namaste ${SITE_CONFIG.brandName}! I'd like to start a tiffin service in ${selectedCity.name} (Haryana). Please share plan details.`
      : `Namaste ${SITE_CONFIG.brandName}! I'd like to book a homestyle tiffin in Haryana. Please share details.`
  );

  return (
    <section className="relative overflow-hidden border-b border-[#E6D8C5] bg-gradient-to-b from-[#FBF7F0] via-[#F7EFE2] to-[#FBF7F0] py-12 sm:py-16 lg:py-20">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        {/* Left Copy */}
        <div className="lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E6D8C5] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#C85A17] shadow-xs">
            <MapPin className="h-3.5 w-3.5" />
            <span>Serving 12 Major Cities & PG Belts Across Haryana</span>
          </div>

          <h1 className="mt-5 font-serif text-4xl font-bold leading-[1.15] tracking-tight text-[#241A13] sm:text-5xl lg:text-[3.35rem]">
            Ghar Jaisa Shuddh Khana, Delivered Hot Across{" "}
            <span className="text-[#C85A17]">Haryana</span>
          </h1>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-[#5C4D42] sm:text-lg">
            Freshly cooked pure-vegetarian lunch & dinner tiffins with soft desi-ghee
            phulkas, seasonal sabzi, dal, and raita. Check your city or sector on our
            live Haryana map and book in 30 seconds via Call or WhatsApp.
          </p>

          {/* Trust Pills */}
          <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2.5 text-sm font-medium text-[#241A13]">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-[#1B6B3A]" />
              Zero Soda & Less Oil
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-[#1B6B3A]" />
              Desi Ghee Tawa Phulkas
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-[#1B6B3A]" />
              Pause Meals Anytime on WhatsApp
            </span>
          </div>

          {/* Primary Call & WhatsApp CTAs */}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <a
              href={SITE_CONFIG.phoneHref}
              className="inline-flex items-center justify-center gap-2.5 rounded-2xl bg-[#C85A17] px-6 py-4 text-base font-bold text-white shadow-md shadow-[#C85A17]/20 transition hover:bg-[#A9480F]"
            >
              <Phone className="h-5 w-5" />
              <span>Call {SITE_CONFIG.phoneDisplay}</span>
            </a>

            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 rounded-2xl bg-[#16A34A] px-6 py-4 text-base font-bold text-white shadow-md shadow-[#16A34A]/20 transition hover:bg-[#15803D]"
            >
              <MessageCircle className="h-5 w-5" />
              <span>
                {selectedCity
                  ? `WhatsApp for ${selectedCity.name}`
                  : "Order on WhatsApp"}
              </span>
            </a>

            <a
              href="#service-map"
              className="inline-flex items-center justify-center gap-2 rounded-2xl border border-[#D8C6B0] bg-white px-5 py-4 text-sm font-bold text-[#241A13] transition hover:border-[#C85A17] hover:bg-[#FBF7F0]"
            >
              <MapPin className="h-4 w-4 text-[#C85A17]" />
              <span>See Haryana Map</span>
            </a>
          </div>

          <p className="mt-4 text-xs text-[#5C4D42]">
            Daily Order Helpline: <strong>{SITE_CONFIG.serviceHours}</strong> • Instant
            booking confirmation on WhatsApp
          </p>
        </div>

        {/* Right Photo Card */}
        <div className="relative lg:col-span-6">
          <div className="relative overflow-hidden rounded-3xl border border-[#E6D8C5] bg-white p-2.5 shadow-xl">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#EFE6D8]">
              <Image
                src="/images/hero-thali.jpg"
                alt="Freshly prepared Haryana vegetarian tiffin thali with dal, sabzi, desi ghee phulkas, rice, and raita"
                fill
                priority
                className="object-cover"
              />
            </div>

            {/* Bottom info strip inside card */}
            <div className="mt-2.5 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#FBF7F0] px-4 py-3">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#1B6B3A]/10 text-[#1B6B3A]">
                  <ShieldCheck className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-bold text-[#241A13]">
                    FSSAI Hygienic Regional Kitchens
                  </p>
                  <p className="text-[11px] text-[#5C4D42]">
                    Food-grade insulated steel & leak-proof dabbas
                  </p>
                </div>
              </div>

              <div className="inline-flex items-center gap-1.5 rounded-full bg-[#C85A17]/10 px-3 py-1 text-xs font-bold text-[#C85A17]">
                <Sparkles className="h-3.5 w-3.5" />
                Starts at ₹84 / meal
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
