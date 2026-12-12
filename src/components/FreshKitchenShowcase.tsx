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
    title: "Haryanvi Kadhi & Tawa Phulka",
    aromaNote: "Sizzling red-chili & jeera tadka over slow-simmered besan kadhi",
    tag: "Lunch Favorite",
    image: "/images/dish-kadhi-phulka.webp",
    alt: "Steaming Haryanvi Kadhi Pakora with red chili tadka and desi ghee phulkas",
  },
  {
    title: "Bubbling Dal Tadka & Sabzi",
    aromaNote: "Roasted cumin in pure desi ghee with fresh mandi aloo-gobhi & raita",
    tag: "Daily Comfort",
    image: "/images/dish-dal-sabzi.webp",
    alt: "Yellow Dal Tadka with bubbling ghee tempering, aloo gobhi sabzi, jeera rice, and boondi raita",
  },
  {
    title: "4-Tier Hot Steel Dabba",
    aromaNote: "Rotis wrapped in clean cotton cloth inside leak-proof steel containers",
    tag: "Office & PG Ready",
    image: "/images/dish-tiffin-dabba.webp",
    alt: "Unpacked 4-tier stainless steel Indian tiffin dabba with curry, dry sabzi, dal, and cotton-wrapped rotis",
  },
  {
    title: "Sunday Shahi Thali & Sweet",
    aromaNote: "Creamy Shahi Paneer, Dal Makhani, Jeera Pulao & warm Gulab Jamun",
    tag: "Sunday Treat",
    image: "/images/dish-sunday-special.webp",
    alt: "Sunday special North Indian brass thali with Shahi Paneer, Dal Makhani, Jeera Pulao, and Gulab Jamun",
  },
];

export default function FreshKitchenShowcase({
  selectedCity,
}: FreshKitchenShowcaseProps) {
  return (
    <section className="relative overflow-hidden border-b border-[#E6D8C5] bg-white py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#C85A17]/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#C85A17]">
                <Flame className="h-3.5 w-3.5" />
                Fresh Off The Tawa
              </span>
              <h2 className="mt-3 font-serif text-3xl font-bold tracking-tight text-[#241A13] sm:text-4xl">
                Warmth, Tadka & Real Ghar Ka Swad
              </h2>
              <p className="mt-2 text-base text-[#5C4D42]">
                Every dabba is packed piping hot right after tempering — soft phulkas
                brushed with desi ghee, fresh seasonal sabzis, and zero shortcuts.
              </p>
            </div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#1B6B3A]">
              Cooked Fresh Twice Daily • 10:30 AM & 6:30 PM
            </p>
          </div>
        </Reveal>

        <div className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SIGNATURE_DISHES.map((dish, idx) => {
            const waUrl = getWhatsAppUrl(
              `Namaste ${SITE_CONFIG.brandName}! I saw "${dish.title}" and want to order a tiffin${
                selectedCity ? ` in ${selectedCity.name}, Haryana` : " in Haryana"
              }.`
            );

            return (
              <Reveal key={dish.title} delayMs={idx * 90}>
                <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-[#E6D8C5] bg-[#FBF7F0] shadow-xs transition duration-300 hover:-translate-y-1 hover:shadow-lg">
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EFE6D8]">
                    <Image
                      src={dish.image}
                      alt={dish.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#241A13]/55 via-transparent to-transparent" />
                    <SteamOverlay intensity="subtle" />

                    <span className="absolute left-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-bold text-[#C85A17] shadow-xs backdrop-blur-xs">
                      {dish.tag}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-4">
                    <div>
                      <h3 className="font-serif text-lg font-bold text-[#241A13] transition-colors group-hover:text-[#C85A17]">
                        {dish.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#5C4D42]">
                        {dish.aromaNote}
                      </p>
                    </div>

                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#16A34A] transition hover:text-[#15803D]"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      <span>Order this taste on WhatsApp →</span>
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
