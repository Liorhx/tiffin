"use client";

import { CalendarDays, Check, MessageCircle, Phone, Sparkles } from "lucide-react";
import {
  SITE_CONFIG,
  ServiceCity,
  TIFFIN_PLANS,
  WEEKLY_MENU,
  getWhatsAppUrl,
} from "@/data/tiffinConfig";

interface PlansAndMenuSectionProps {
  selectedCity: ServiceCity | null;
}

export default function PlansAndMenuSection({
  selectedCity,
}: PlansAndMenuSectionProps) {
  return (
    <>
      {/* Tiffin Plans */}
      <section
        id="plans"
        className="scroll-mt-20 border-t border-[#E6D8C5] bg-white py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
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

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {TIFFIN_PLANS.map((plan) => {
              const waUrl = getWhatsAppUrl(
                `Namaste ${SITE_CONFIG.brandName}! I want to book the "${plan.name}" (${plan.priceMonthly})${
                  selectedCity ? ` in ${selectedCity.name}, Haryana` : " in Haryana"
                }. Please confirm availability.`
              );

              return (
                <div
                  key={plan.id}
                  className={`relative flex flex-col justify-between rounded-3xl border p-6 sm:p-8 transition ${
                    plan.popular
                      ? "border-[#C85A17] bg-[#FBF7F0] shadow-lg shadow-[#C85A17]/10"
                      : "border-[#E6D8C5] bg-white shadow-sm"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-serif text-2xl font-bold text-[#241A13]">
                        {plan.name}
                      </h3>
                      {plan.badge && (
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-bold ${
                            plan.popular
                              ? "bg-[#C85A17] text-white"
                              : "bg-[#F4ECE0] text-[#5C4D42]"
                          }`}
                        >
                          {plan.badge}
                        </span>
                      )}
                    </div>

                    <p className="mt-2 text-sm text-[#5C4D42]">{plan.tagline}</p>

                    <div className="mt-5 flex items-baseline gap-2 border-b border-[#E6D8C5] pb-5">
                      <span className="font-serif text-3xl font-bold text-[#241A13]">
                        {plan.priceMonthly}
                      </span>
                      <span className="text-xs font-semibold text-[#1B6B3A]">
                        ({plan.pricePerMeal})
                      </span>
                    </div>

                    <ul className="mt-5 space-y-3">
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

                  <div className="mt-6 grid grid-cols-2 gap-2.5">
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
              );
            })}
          </div>
        </div>
      </section>

      {/* Weekly Menu */}
      <section id="weekly-menu" className="scroll-mt-20 border-t border-[#E6D8C5] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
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
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#16A34A] px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[#15803D]"
            >
              <MessageCircle className="h-4 w-4" />
              Get Today&apos;s Menu on WhatsApp
            </a>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {WEEKLY_MENU.map((item) => (
              <div
                key={item.day}
                className="flex flex-col justify-between rounded-2xl border border-[#E6D8C5] bg-white p-5 shadow-xs"
              >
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
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
