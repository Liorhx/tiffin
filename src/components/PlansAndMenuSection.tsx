"use client";

import Image from "next/image";
import { Check, MessageCircle, Phone, Sparkles } from "lucide-react";
import {
  SITE_CONFIG,
  ServiceCity,
  TIFFIN_PLANS,
  getWhatsAppUrl,
} from "@/data/tiffinConfig";
import Reveal from "./Reveal";

interface PlansSectionProps {
  selectedCity: ServiceCity | null;
}

const PLAN_IMAGES: Record<string, { src: string; alt: string }> = {
  trial: {
    src: "/images/dish-tiffin-dabba.webp",
    alt: "Unpacked 4-tier Indian stainless steel tiffin dabba with fresh sabzi, dal, and rotis",
  },
  "monthly-single": {
    src: "/images/dish-dal-sabzi.webp",
    alt: "Steaming yellow Dal Tadka, Aloo Gobhi sabzi, jeera rice, and boondi raita",
  },
  "monthly-combo": {
    src: "/images/dish-sunday-special.webp",
    alt: "Full day homestyle Haryana thali featuring Shahi Paneer, Dal Makhani, Pulao, and Gulab Jamun",
  },
};

export default function PlansSection({ selectedCity }: PlansSectionProps) {
  return (
    <section
      id="plans"
      className="scroll-mt-20 border-t border-[#E6D8C5] bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#C85A17]/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#C85A17]">
              <Sparkles className="h-3.5 w-3.5" />
              Transparent Pricing
            </span>
            <h2 className="mt-3 font-serif text-3xl font-bold tracking-tight text-[#241A13] sm:text-4xl">
              Simple Monthly & Trial Tiffin Plans
            </h2>
            <p className="mt-2 text-base text-[#5C4D42]">
              No app sign-up or hidden delivery charges. Pick a plan and call or WhatsApp
              us directly{selectedCity ? ` for ${selectedCity.name}` : ""}.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {TIFFIN_PLANS.map((plan, idx) => {
            const waUrl = getWhatsAppUrl(
              `Namaste ${SITE_CONFIG.brandName}! I want to book the "${plan.name}" (${plan.priceMonthly})${
                selectedCity ? ` in ${selectedCity.name}, Haryana` : " in Haryana"
              }. Please confirm availability.`
            );
            const planImg = PLAN_IMAGES[plan.id] ?? PLAN_IMAGES["monthly-single"];

            return (
              <Reveal key={plan.id} delayMs={idx * 100}>
                <div
                  className={`group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border transition duration-300 hover:-translate-y-1 ${
                    plan.popular
                      ? "border-[#C85A17] bg-[#FBF7F0] shadow-lg shadow-[#C85A17]/10"
                      : "border-[#E6D8C5] bg-white shadow-sm hover:shadow-md"
                  }`}
                >
                  <div>
                    {/* Appetizing Food Image Header */}
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EFE6D8]">
                      <Image
                        src={planImg.src}
                        alt={planImg.alt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 33vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#241A13]/60 via-[#241A13]/10 to-transparent" />
                      {plan.badge && (
                        <span
                          className={`absolute right-4 top-4 rounded-full px-3 py-1 text-xs font-bold shadow-sm ${
                            plan.popular
                              ? "bg-[#C85A17] text-white"
                              : "bg-white/95 text-[#241A13]"
                          }`}
                        >
                          {plan.badge}
                        </span>
                      )}
                      <div className="absolute bottom-3 left-4 right-4 flex items-baseline justify-between text-white">
                        <span className="font-serif text-2xl font-bold drop-shadow">
                          {plan.priceMonthly}
                        </span>
                        <span className="rounded-full bg-white/90 px-2.5 py-0.5 text-xs font-bold text-[#1B6B3A]">
                          {plan.pricePerMeal}
                        </span>
                      </div>
                    </div>

                    <div className="p-6 sm:p-7">
                      <h3 className="font-serif text-2xl font-bold text-[#241A13]">
                        {plan.name}
                      </h3>
                      <p className="mt-1.5 text-sm text-[#5C4D42]">{plan.tagline}</p>

                      <ul className="mt-5 space-y-3 border-t border-[#E6D8C5] pt-5">
                        {plan.includes.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-sm text-[#241A13]"
                          >
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#1B6B3A]" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      <p className="mt-5 rounded-xl bg-[#F4ECE0]/70 px-3.5 py-2 text-xs font-medium text-[#5C4D42]">
                        <strong>Ideal for:</strong> {plan.idealFor}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5 px-6 pb-6 sm:px-7 sm:pb-7">
                    <a
                      href={SITE_CONFIG.phoneHref}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#C85A17] bg-white px-3 py-3 text-sm font-semibold text-[#C85A17] transition hover:bg-[#C85A17] hover:text-white"
                    >
                      <Phone className="h-4 w-4" />
                      Call
                    </a>
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#16A34A] px-3 py-3 text-sm font-semibold text-white transition hover:bg-[#15803D]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      WhatsApp
                    </a>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
