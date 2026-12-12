import Image from "next/image";
import { CalendarDays, MessageCircle } from "lucide-react";
import { SITE_CONFIG, WEEKLY_MENU, getWhatsAppUrl } from "@/data/tiffinConfig";
import Reveal from "./Reveal";

export default function WeeklyMenuSection() {
  return (
    <section
      id="weekly-menu"
      className="scroll-mt-20 border-t border-[#E6D8C5] py-8 sm:py-14 lg:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end sm:gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1B6B3A]/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#1B6B3A]">
                <CalendarDays className="h-3.5 w-3.5" />
                Homestyle Variety
              </span>
              <h2 className="mt-2.5 font-serif text-2xl font-bold tracking-tight text-[#241A13] sm:mt-3 sm:text-4xl">
                Sample Weekly Haryana Ghar Ka Menu
              </h2>
              <p className="mt-1.5 text-sm text-[#5C4D42] sm:mt-2 sm:text-base">
                Fresh seasonal vegetables sourced from local Haryana mandis, cooked daily
                without repetitive gravy bases.
              </p>
            </div>
            <a
              href={getWhatsAppUrl(
                `Namaste ${SITE_CONFIG.brandName}! Please send me today's live tiffin menu.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit shrink-0 items-center gap-2 rounded-xl bg-[#16A34A] px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#15803D] sm:text-sm"
            >
              <MessageCircle className="h-4 w-4" />
              Get Today&apos;s Menu on WhatsApp
            </a>
          </div>
        </Reveal>

        {/* Visual Featured Dish Strip */}
        <Reveal delayMs={80}>
          <div className="mt-5 grid grid-cols-1 gap-3 overflow-hidden rounded-2xl border border-[#E6D8C5] bg-white p-2.5 shadow-xs sm:mt-8 sm:gap-4 sm:rounded-3xl sm:p-3 md:grid-cols-12">
            <div className="group relative aspect-[16/9] overflow-hidden rounded-xl bg-[#EFE6D8] sm:rounded-2xl md:col-span-4 md:aspect-auto md:min-h-[190px]">
              <Image
                src="/images/menu-dal-rice.webp"
                alt="Hot yellow Dal Tadka, Aloo Gobhi sabzi, jeera rice, and boondi raita"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <span className="absolute bottom-2.5 left-2.5 rounded-full bg-[#241A13]/85 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-xs sm:bottom-3 sm:left-3 sm:px-3 sm:text-xs">
                Fresh Dal, Rice &amp; Sabzi
              </span>
            </div>

            <div className="flex flex-col justify-center px-2 py-1 sm:px-3 sm:py-2 md:col-span-4 md:px-5">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#C85A17] sm:text-xs">
                Our Kitchen Promise
              </p>
              <h3 className="mt-1 font-serif text-lg font-bold text-[#241A13] sm:text-xl">
                Pure Mustard Oil, Desi Ghee &amp; Fresh Atta
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#5C4D42] sm:mt-2 sm:text-sm">
                Every morning we knead fresh chakki atta, grind whole spices, and prepare
                separate lunch &amp; dinner menus so you never feel like eating hotel food.
              </p>
            </div>

            <div className="group relative aspect-[16/9] overflow-hidden rounded-xl bg-[#EFE6D8] sm:rounded-2xl md:col-span-4 md:aspect-auto md:min-h-[190px]">
              <Image
                src="/images/menu-tiffin-close.webp"
                alt="Hygienic steel tiffin with cotton-wrapped rotis, cucumber salad, and mango pickle"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <span className="absolute bottom-2.5 left-2.5 rounded-full bg-[#C85A17]/95 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-xs sm:bottom-3 sm:left-3 sm:px-3 sm:text-xs">
                Cotton-Wrapped Rotis &amp; Achar
              </span>
            </div>
          </div>
        </Reveal>

        <div className="mt-5 grid grid-cols-1 gap-3 sm:mt-8 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 xl:grid-cols-4">
          {WEEKLY_MENU.map((item, idx) => (
            <Reveal key={item.day} delayMs={idx * 45}>
              <div className="flex h-full flex-col justify-between rounded-xl border border-[#E6D8C5] bg-white p-3.5 shadow-xs transition duration-300 hover:-translate-y-0.5 hover:border-[#C85A17]/40 hover:shadow-md sm:rounded-2xl sm:p-5">
                <div>
                  <h3 className="font-serif text-base font-bold text-[#C85A17] sm:text-lg">
                    {item.day}
                  </h3>
                  <div className="mt-2 space-y-2 text-xs sm:mt-3 sm:space-y-2.5 sm:text-sm">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#1B6B3A] sm:text-[11px]">
                        Lunch
                      </span>
                      <p className="mt-0.5 text-[#241A13]">{item.lunch}</p>
                    </div>
                    <div className="border-t border-[#EFE6D8] pt-2 sm:pt-2.5">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#5C4D42] sm:text-[11px]">
                        Dinner
                      </span>
                      <p className="mt-0.5 text-[#241A13]">{item.dinner}</p>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
