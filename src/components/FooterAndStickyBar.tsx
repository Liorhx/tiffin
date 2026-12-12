"use client";

import {
  Clock,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  UtensilsCrossed,
} from "lucide-react";
import {
  HARYANA_SERVICE_CITIES,
  SITE_CONFIG,
  ServiceCity,
  getWhatsAppUrl,
} from "@/data/tiffinConfig";
import Reveal from "./Reveal";

interface FooterAndStickyBarProps {
  selectedCity: ServiceCity | null;
  onSelectCity: (city: ServiceCity) => void;
}

export default function FooterAndStickyBar({
  selectedCity,
  onSelectCity,
}: FooterAndStickyBarProps) {
  const waUrl = getWhatsAppUrl(
    selectedCity
      ? `Namaste ${SITE_CONFIG.brandName}! I want to start a tiffin service in ${selectedCity.name}, Haryana.`
      : `Namaste ${SITE_CONFIG.brandName}! I want to enquire about daily tiffin service in Haryana.`
  );

  const steps = [
    {
      step: "01",
      title: "Check Your Area on Map",
      desc: "Find your Haryana city, sector, or pincode on the interactive coverage map above.",
      icon: MapPin,
    },
    {
      step: "02",
      title: "Call or WhatsApp Us",
      desc: "Tap Call or WhatsApp with your preferred plan (Trial, Lunch, Dinner, or Combo).",
      icon: MessageCircle,
    },
    {
      step: "03",
      title: "Hot Dabba at Your Door",
      desc: "Receive freshly cooked homestyle tiffins daily on time — pause or resume anytime.",
      icon: Clock,
    },
  ];

  return (
    <>
      {/* How It Works + Direct CTA Banner */}
      <section
        id="how-it-works"
        className="scroll-mt-20 border-t border-[#E6D8C5] bg-white py-8 sm:py-14 lg:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#C85A17]/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#C85A17]">
              <ShieldCheck className="h-3.5 w-3.5" />
              Easy Ordering
            </span>
            <h2 className="mt-2.5 font-serif text-2xl font-bold tracking-tight text-[#241A13] sm:mt-3 sm:text-4xl">
              Start Your Tiffin in 3 Simple Steps
            </h2>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-3.5 sm:mt-10 sm:gap-6 md:grid-cols-3">
            {steps.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.step} delayMs={idx * 90}>
                  <div className="h-full rounded-2xl border border-[#E6D8C5] bg-[#FBF7F0] p-4 transition duration-300 hover:-translate-y-1 hover:shadow-md sm:p-6">
                    <div className="flex items-center justify-between">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#C85A17] text-white sm:h-11 sm:w-11">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="font-serif text-xl font-bold text-[#D8C6B0] sm:text-2xl">
                        {item.step}
                      </span>
                    </div>
                    <h3 className="mt-3 font-serif text-lg font-bold text-[#241A13] sm:mt-4 sm:text-xl">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#5C4D42] sm:mt-2">
                      {item.desc}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>

          {/* Direct Call & WhatsApp Banner */}
          <Reveal delayMs={120}>
            <div className="mt-7 flex flex-col items-start justify-between gap-4 rounded-2xl bg-[#241A13] p-5 text-white sm:mt-12 sm:gap-6 sm:rounded-3xl sm:p-10 lg:flex-row lg:items-center">
              <div className="max-w-xl">
                <h3 className="font-serif text-xl font-bold sm:text-3xl">
                  Hungry for Homemade Food Today?
                </h3>
                <p className="mt-1.5 text-xs text-[#E6D8C5] sm:mt-2 sm:text-base">
                  Speak directly with our Haryana kitchen coordinator to book a 3-day trial
                  or monthly subscription. No lengthy forms!
                </p>
              </div>
              <div className="grid w-full grid-cols-2 gap-2.5 sm:flex sm:w-auto sm:flex-row sm:gap-3">
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#C85A17] px-4 py-3 text-xs font-bold text-white transition hover:bg-[#A9480F] sm:px-6 sm:py-3.5 sm:text-sm"
                >
                  <Phone className="h-4 w-4 shrink-0" />
                  <span className="truncate">Call Now</span>
                </a>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#16A34A] px-4 py-3 text-xs font-bold text-white transition hover:bg-[#15803D] sm:px-6 sm:py-3.5 sm:text-sm"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" />
                  <span className="truncate">WhatsApp</span>
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#E6D8C5] bg-[#F4ECE0] pb-20 pt-8 sm:pt-12 md:pb-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
            <div className="md:col-span-4">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#C85A17] text-white">
                  <UtensilsCrossed className="h-4 w-4" />
                </span>
                <span className="font-serif text-lg font-bold text-[#241A13]">
                  {SITE_CONFIG.brandName}
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#5C4D42]">
                {SITE_CONFIG.tagline}. Freshly cooked homestyle tiffins delivered to homes,
                PGs, hostels, and offices across Haryana.
              </p>
              <p className="mt-3 text-xs text-[#5C4D42]">
                <strong>HQ:</strong> {SITE_CONFIG.headquarters}
                <br />
                <strong>Hours:</strong> {SITE_CONFIG.serviceHours}
              </p>
            </div>

            <div className="md:col-span-5">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#241A13]">
                Haryana Service Cities (Click to Locate)
              </h4>
              <div className="mt-3 flex flex-wrap gap-2">
                {HARYANA_SERVICE_CITIES.map((city) => (
                  <a
                    key={city.id}
                    href="#service-map"
                    onClick={() => onSelectCity(city)}
                    className="rounded-lg border border-[#D8C6B0] bg-white px-2.5 py-1 text-xs font-medium text-[#241A13] transition hover:border-[#C85A17] hover:text-[#C85A17]"
                  >
                    {city.name}
                  </a>
                ))}
              </div>
            </div>

            <div className="md:col-span-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#241A13]">
                Quick Contact
              </h4>
              <div className="mt-3 space-y-2.5 text-sm">
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="flex items-center gap-2 font-semibold text-[#C85A17] hover:underline"
                >
                  <Phone className="h-4 w-4" />
                  {SITE_CONFIG.phoneDisplay}
                </a>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 font-semibold text-[#16A34A] hover:underline"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp Support
                </a>
                <p className="text-xs text-[#5C4D42]">{SITE_CONFIG.email}</p>
              </div>
            </div>
          </div>

          <div className="mt-10 border-t border-[#D8C6B0] pt-6 text-center text-xs text-[#5C4D42]">
            © {new Date().getFullYear()} {SITE_CONFIG.brandName}. Pure Veg Homestyle Tiffin
            Service in Haryana.
          </div>
        </div>
      </footer>

      {/* Mobile Sticky Bottom Bar for Instant Call & WhatsApp */}
      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-[#E6D8C5] bg-white/95 p-3 shadow-[0_-6px_20px_rgba(36,26,19,0.12)] backdrop-blur-md md:hidden">
        <div className="grid grid-cols-2 gap-2.5">
          <a
            href={SITE_CONFIG.phoneHref}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#C85A17] py-3 text-sm font-bold text-white"
          >
            <Phone className="h-4 w-4" />
            Call Now
          </a>
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#16A34A] py-3 text-sm font-bold text-white"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp
          </a>
        </div>
      </div>

      {/* Desktop Floating WhatsApp + Call Quick Action */}
      <div className="fixed bottom-6 right-6 z-40 hidden flex-col gap-2.5 md:flex">
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Order on WhatsApp"
          className="inline-flex items-center gap-2 rounded-full bg-[#16A34A] px-4 py-3 text-sm font-bold text-white shadow-lg transition hover:scale-105 hover:bg-[#15803D]"
        >
          <MessageCircle className="h-5 w-5" />
          <span>WhatsApp Order</span>
        </a>
      </div>
    </>
  );
}
