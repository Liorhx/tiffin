import Image from "next/image";
import { CalendarDays, MessageCircle } from "lucide-react";
import { SITE_CONFIG, WEEKLY_MENU, getWhatsAppUrl } from "@/data/tiffinConfig";
import Reveal from "./Reveal";

export default function WeeklyMenuSection() {
  return (
    <section id="weekly-menu" className="scroll-mt-20 border-t border-[#E6D8C5] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1B6B3A]/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#1B6B3A]">
                <CalendarDays className="h-3.5 w-3.5" />
                Homestyle Variety
              </span>
              <h2 className="mt-3 font-serif text-3xl font-bold tracking-tight text-[#241A13] sm:text-4xl">
                Sample Weekly Haryana Ghar Ka Menu
              </h2>
              <p className="mt-2 text-base text-[#5C4D42]">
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
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#16A34A] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#15803D]"
            >
              <MessageCircle className="h-4 w-4" />
              Get Today&apos;s Menu on WhatsApp
            </a>
          </div>
        </Reveal>

        {/* Visual Featured Dish Strip */}
        <Reveal delayMs={80}>
          <div className="mt-8 grid grid-cols-1 gap-4 overflow-hidden rounded-3xl border border-[#E6D8C5] bg-white p-3 shadow-xs md:grid-cols-12">
            <div className="group relative aspect-[16/9] overflow-hidden rounded-2xl bg-[#EFE6D8] md:col-span-4 md:aspect-auto md:min-h-[190px]">
              <Image
                src="/images/dish-kadhi-phulka.webp"
                alt="Hot Haryanvi Kadhi Pakora with desi ghee phulkas"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <span className="absolute bottom-3 left-3 rounded-full bg-[#241A13]/85 px-3 py-1 text-xs font-semibold text-white backdrop-blur-xs">
                Tuesday Haryanvi Kadhi
              </span>
            </div>

            <div className="flex flex-col justify-center px-3 py-2 md:col-span-4 md:px-5">
              <p className="text-xs font-bold uppercase tracking-wider text-[#C85A17]">
                Our Kitchen Promise
              </p>
              <h3 className="mt-1 font-serif text-xl font-bold text-[#241A13]">
                Pure Mustard Oil, Desi Ghee & Fresh Atta
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#5C4D42]">
                Every morning we knead fresh chakki atta, grind whole spices, and prepare
                separate lunch &amp; dinner menus so you never feel like eating hotel food.
              </p>
            </div>

            <div className="group relative aspect-[16/9] overflow-hidden rounded-2xl bg-[#EFE6D8] md:col-span-4 md:aspect-auto md:min-h-[190px]">
              <Image
                src="/images/dish-sunday-special.webp"
                alt="Sunday Special Shahi Paneer, Dal Makhani and Gulab Jamun thali"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <span className="absolute bottom-3 left-3 rounded-full bg-[#C85A17]/95 px-3 py-1 text-xs font-semibold text-white backdrop-blur-xs">
                Sunday Special Feast + Sweet
              </span>
            </div>
          </div>
        </Reveal>

        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {WEEKLY_MENU.map((item, idx) => (
            <Reveal key={item.day} delayMs={idx * 50}>
              <div className="flex h-full flex-col justify-between rounded-2xl border border-[#E6D8C5] bg-white p-5 shadow-xs transition duration-300 hover:-translate-y-0.5 hover:border-[#C85A17]/40 hover:shadow-md">
                <div>
                  <h3 className="font-serif text-lg font-bold text-[#C85A17]">
                    {item.day}
                  </h3>
                  <div className="mt-3 space-y-2.5 text-sm">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#1B6B3A]">
                        Lunch
                      </span>
                      <p className="mt-0.5 text-[#241A13]">{item.lunch}</p>
                    </div>
                    <div className="border-t border-[#EFE6D8] pt-2.5">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#5C4D42]">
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
