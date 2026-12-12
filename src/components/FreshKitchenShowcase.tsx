"use client";

import Image from "next/image";
import { Flame, MessageCircle } from "lucide-react";
import { SITE_CONFIG, ServiceCity, getWhatsAppUrl } from "@/data/tiffinConfig";
import Reveal from "./Reveal";
import SteamOverlay from "./SteamOverlay";

interface FreshKitchenShowcaseProps {
  selectedCity: ServiceCity | null;
}

const SIGNATURE_DISHES = [
  {
    title: "Sizzling Desi Ghee Tadka",
    aromaNote: "Roasted jeera, red chili & curry leaves poured hot over dal",
    tag: "Live Tadka",
    image: "/images/dish-tadka-pour.webp",
    alt: "Sizzling desi ghee tadka with cumin, red chili, and curry leaves poured into hot yellow dal",
  },
  {
    title: "Ghee-Brushed Tawa Phulkas",
    aromaNote: "Soft whole-wheat rotis brushed with pure desi ghee, served with onion & lemon",
    tag: "Fresh Atta",
    image: "/images/dish-ghee-phulka.webp",
    alt: "Warm golden desi ghee tawa phulkas stacked with sliced red onions and lemon",
  },
  {
    title: "Mandi Aloo Gobhi & Raita",
    aromaNote: "Seasonal Haryana vegetables paired with cool roasted-jeera boondi raita",
    tag: "Daily Sabzi",
    image: "/images/dish-aloo-gobhi.webp",
    alt: "Homestyle aloo gobhi matar sabzi in terracotta bowl beside fresh boondi raita",
  },
  {
    title: "Shahi Paneer & Gulab Jamun",
    aromaNote: "Sunday special brass thali with Dal Makhani and syrup-warm sweet",
    tag: "Sunday Treat",
    image: "/images/dish-gulab-paneer.webp",
    alt: "Brass bowls of Shahi Paneer, Dal Makhani, and Gulab Jamun",
  },
];

export default function FreshKitchenShowcase({
  selectedCity,
}: FreshKitchenShowcaseProps) {
  return (
    <section className="relative overflow-hidden border-b border-[#E6D8C5] bg-white py-8 sm:py-14 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end sm:gap-4">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#C85A17]/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#C85A17] sm:text-xs">
                <Flame className="h-3.5 w-3.5" />
                Fresh Off The Tawa
              </span>
              <h2 className="mt-2.5 font-serif text-2xl font-bold tracking-tight text-[#241A13] sm:mt-3 sm:text-4xl">
                Warmth, Tadka &amp; Real Ghar Ka Swad
              </h2>
              <p className="mt-1.5 text-sm text-[#5C4D42] sm:mt-2 sm:text-base">
                Every dabba is packed piping hot right after tempering — soft phulkas
                brushed with desi ghee, fresh seasonal sabzis, and zero shortcuts.
              </p>
            </div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#1B6B3A] sm:text-xs">
              Cooked Fresh Twice Daily • 10:30 AM &amp; 6:30 PM
            </p>
          </div>
        </Reveal>

        <div className="mt-5 grid grid-cols-2 gap-3 sm:mt-8 sm:gap-5 lg:grid-cols-4">
          {SIGNATURE_DISHES.map((dish, idx) => {
            const waUrl = getWhatsAppUrl(
              `Namaste ${SITE_CONFIG.brandName}! I saw "${dish.title}" and want to order a tiffin${
                selectedCity ? ` in ${selectedCity.name}, Haryana` : " in Haryana"
              }.`
            );

            return (
              <Reveal key={dish.title} delayMs={idx * 80}>
                <article className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-[#E6D8C5] bg-[#FBF7F0] shadow-xs transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:rounded-2xl">
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EFE6D8]">
                    <Image
                      src={dish.image}
                      alt={dish.alt}
                      fill
                      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#241A13]/50 via-transparent to-transparent" />
                    <SteamOverlay intensity="subtle" />

                    <span className="absolute left-2 top-2 rounded-full bg-white/95 px-2 py-0.5 text-[10px] font-bold text-[#C85A17] shadow-xs backdrop-blur-xs sm:left-3 sm:top-3 sm:px-2.5 sm:py-1 sm:text-[11px]">
                      {dish.tag}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-3 sm:p-4">
                    <div>
                      <h3 className="font-serif text-sm font-bold leading-snug text-[#241A13] transition-colors group-hover:text-[#C85A17] sm:text-lg">
                        {dish.title}
                      </h3>
                      <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-[#5C4D42] sm:mt-1.5 sm:line-clamp-none sm:text-xs">
                        {dish.aromaNote}
                      </p>
                    </div>

                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2.5 inline-flex items-center gap-1 text-[11px] font-bold text-[#16A34A] transition hover:text-[#15803D] sm:mt-4 sm:gap-1.5 sm:text-xs"
                    >
                      <MessageCircle className="h-3 w-3 shrink-0 sm:h-3.5 sm:w-3.5" />
                      <span>Order on WhatsApp →</span>
                    </a>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
