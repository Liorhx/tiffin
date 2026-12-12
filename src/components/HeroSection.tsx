"use client";

import Image from "next/image";
import {
  CheckCircle2,
  Flame,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { SITE_CONFIG, ServiceCity, getWhatsAppUrl } from "@/data/tiffinConfig";
import SteamOverlay from "./SteamOverlay";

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
    <section className="relative overflow-hidden border-b border-[#E6D8C5] bg-gradient-to-b from-[#FBF7F0] via-[#F7EFE2] to-[#FBF7F0] py-6 sm:py-12 lg:py-16">
      {/* Subtle warm kitchen ambient glow */}
      <div
        aria-hidden="true"
        className="animate-aroma-glow pointer-events-none absolute -right-24 top-10 h-96 w-96 rounded-full bg-[#C85A17]/12 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-[#D97706]/10 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-6 px-4 sm:gap-10 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        {/* Left Copy */}
        <div className="lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E6D8C5] bg-white px-3 py-1 text-[11px] font-semibold text-[#C85A17] shadow-xs sm:px-3.5 sm:py-1.5 sm:text-xs">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#16A34A] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#16A34A]" />
            </span>
            <span>Cooking Fresh Today • 12 Haryana Cities</span>
          </div>

          <h1 className="mt-3.5 font-serif text-[1.9rem] font-bold leading-[1.15] tracking-tight text-[#241A13] sm:mt-5 sm:text-5xl lg:text-[3.35rem]">
            Ghar Jaisa Shuddh Khana, Delivered Hot Across{" "}
            <span className="text-[#C85A17]">Haryana</span>
          </h1>

          <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#5C4D42] sm:mt-4 sm:text-lg">
            Freshly cooked pure-vegetarian lunch & dinner tiffins with soft desi-ghee
            phulkas, sizzling tadka dal, seasonal sabzi, and cool raita. Check your
            Haryana area on the map and order in one tap via Call or WhatsApp.
          </p>

          {/* Trust Pills */}
          <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-xs font-medium text-[#241A13] sm:mt-6 sm:gap-x-5 sm:gap-y-2.5 sm:text-sm">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-[#1B6B3A] sm:h-4 sm:w-4" />
              Zero Soda & Less Oil
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-[#1B6B3A] sm:h-4 sm:w-4" />
              Desi Ghee Tawa Phulkas
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-[#1B6B3A] sm:h-4 sm:w-4" />
              Pause Meals on WhatsApp
            </span>
          </div>

          {/* Primary Call & WhatsApp CTAs */}
          <div className="mt-5 grid grid-cols-2 gap-2.5 sm:mt-8 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
            <a
              href={SITE_CONFIG.phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#C85A17] px-3 py-3 text-sm font-bold text-white shadow-md shadow-[#C85A17]/20 transition hover:-translate-y-0.5 hover:bg-[#A9480F] sm:rounded-2xl sm:px-6 sm:py-4 sm:text-base"
            >
              <Phone className="h-4 w-4 shrink-0 sm:h-5 sm:w-5" />
              <span className="truncate">Call Now</span>
            </a>

            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#16A34A] px-3 py-3 text-sm font-bold text-white shadow-md shadow-[#16A34A]/20 transition hover:-translate-y-0.5 hover:bg-[#15803D] sm:rounded-2xl sm:px-6 sm:py-4 sm:text-base"
            >
              <MessageCircle className="h-4 w-4 shrink-0 sm:h-5 sm:w-5" />
              <span className="truncate">
                {selectedCity ? `WhatsApp (${selectedCity.name})` : "WhatsApp Order"}
              </span>
            </a>

            <a
              href="#service-map"
              className="col-span-2 inline-flex items-center justify-center gap-2 rounded-xl border border-[#D8C6B0] bg-white px-4 py-2.5 text-xs font-bold text-[#241A13] transition hover:border-[#C85A17] hover:bg-[#FBF7F0] sm:col-span-1 sm:rounded-2xl sm:px-5 sm:py-4 sm:text-sm"
            >
              <MapPin className="h-4 w-4 text-[#C85A17]" />
              <span>See Haryana Coverage Map</span>
            </a>
          </div>

          <p className="mt-3 text-[11px] text-[#5C4D42] sm:mt-4 sm:text-xs">
            Helpline: <strong>{SITE_CONFIG.phoneDisplay}</strong> • {SITE_CONFIG.serviceHours}
          </p>
        </div>

        {/* Right Photo Card with Rising Steam & Floating Aroma Badges */}
        <div className="relative lg:col-span-6">
          {/* Floating Aroma Badge - Top Left */}
          <div className="animate-float-gentle absolute -left-2 top-5 z-20 hidden items-center gap-2 rounded-2xl border border-[#E6D8C5] bg-white/95 px-3.5 py-2 shadow-lg backdrop-blur-sm sm:inline-flex">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#C85A17]/15 text-[#C85A17]">
              <Flame className="h-4 w-4" />
            </span>
            <div>
              <p className="text-[11px] font-bold text-[#241A13]">Desi Ghee Tadka</p>
              <p className="text-[10px] text-[#5C4D42]">Tempered fresh before dispatch</p>
            </div>
          </div>

          {/* Floating Freshness Badge - Right */}
          <div className="animate-float-gentle-delayed absolute -right-2 bottom-20 z-20 hidden items-center gap-2 rounded-2xl border border-[#E6D8C5] bg-white/95 px-3.5 py-2 shadow-lg backdrop-blur-sm sm:inline-flex">
            <span className="h-2.5 w-2.5 rounded-full bg-[#16A34A]" />
            <p className="text-xs font-bold text-[#241A13]">
              Piping Hot Steel Dabba
            </p>
          </div>

          <div className="group relative overflow-hidden rounded-2xl border border-[#E6D8C5] bg-white p-2 shadow-lg sm:rounded-3xl sm:p-2.5 sm:shadow-xl">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#EFE6D8] sm:aspect-[4/3] sm:rounded-2xl">
              <Image
                src="/images/hero-thali.webp"
                alt="Freshly prepared Haryana vegetarian tiffin thali with dal, sabzi, desi ghee phulkas, rice, and raita"
                fill
                priority
                fetchPriority="high"
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
              {/* Soft rising aromatic steam animation */}
              <SteamOverlay intensity="normal" />
            </div>

            {/* Bottom info strip inside card */}
            <div className="mt-2 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#FBF7F0] px-3 py-2 sm:mt-2.5 sm:rounded-2xl sm:px-4 sm:py-3">
              <div className="flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#1B6B3A]/10 text-[#1B6B3A] sm:h-9 sm:w-9 sm:rounded-xl">
                  <ShieldCheck className="h-4 w-4 sm:h-5 sm:w-5" />
                </span>
                <div>
                  <p className="text-[11px] font-bold text-[#241A13] sm:text-xs">
                    FSSAI Hygienic Kitchens
                  </p>
                  <p className="text-[10px] text-[#5C4D42] sm:text-[11px]">
                    Food-grade insulated steel dabbas
                  </p>
                </div>
              </div>

              <div className="inline-flex items-center gap-1 rounded-full bg-[#C85A17]/10 px-2.5 py-1 text-[11px] font-bold text-[#C85A17] sm:text-xs">
                <Sparkles className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                From ₹84/meal
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
