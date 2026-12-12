"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import {
  CheckCircle2,
  Clock,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  RotateCcw,
  Search,
} from "lucide-react";
import {
  HARYANA_SERVICE_CITIES,
  SITE_CONFIG,
  ServiceCity,
  getWhatsAppUrl,
} from "@/data/tiffinConfig";

const HaryanaLeafletMap = dynamic(() => import("./HaryanaLeafletMap"), {
  ssr: false,
  loading: () => (
    <div className="flex h-[430px] w-full items-center justify-center rounded-2xl border border-[#E6D8C5] bg-[#F4ECE0] sm:h-[520px] lg:h-[580px]">
      <div className="flex flex-col items-center gap-3 text-center">
        <MapPin className="h-8 w-8 animate-bounce text-[#C85A17]" />
        <p className="text-sm font-medium text-[#5C4D42]">
          Loading interactive Haryana delivery map...
        </p>
      </div>
    </div>
  ),
});

interface ServiceAreaSectionProps {
  selectedCity: ServiceCity | null;
  onSelectCity: (city: ServiceCity | null) => void;
}

export default function ServiceAreaSection({
  selectedCity,
  onSelectCity,
}: ServiceAreaSectionProps) {
  const [query, setQuery] = useState("");
  const [resetSignal, setResetSignal] = useState(0);
  const [shouldLoadMap, setShouldLoadMap] = useState(false);
  const mapTriggerRef = useRef<HTMLDivElement | null>(null);
  const mapVisible = shouldLoadMap || Boolean(selectedCity);

  useEffect(() => {
    if (mapVisible) return;

    const el = mapTriggerRef.current;
    if (!el) return;

    if (typeof IntersectionObserver === "undefined") {
      const id = window.setTimeout(() => setShouldLoadMap(true), 0);
      return () => window.clearTimeout(id);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoadMap(true);
          observer.disconnect();
        }
      },
      { rootMargin: "350px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [mapVisible]);

  const filteredCities = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return HARYANA_SERVICE_CITIES;
    return HARYANA_SERVICE_CITIES.filter((city) => {
      return (
        city.name.toLowerCase().includes(q) ||
        city.district.toLowerCase().includes(q) ||
        city.pincodes.some((p) => p.includes(q)) ||
        city.localities.some((loc) => loc.toLowerCase().includes(q))
      );
    });
  }, [query]);

  const activeCity = selectedCity ?? HARYANA_SERVICE_CITIES[2]; // Default detail card preview: Rohtak

  const handleCitySelect = (city: ServiceCity) => {
    onSelectCity(city);
  };

  const handleResetView = () => {
    onSelectCity(null);
    setQuery("");
    setResetSignal((prev) => prev + 1);
  };

  const customInquiryUrl = getWhatsAppUrl(
    query.trim()
      ? `Namaste ${SITE_CONFIG.brandName}! Do you deliver tiffin in "${query.trim()}" (Haryana)? Please let me know.`
      : `Namaste ${SITE_CONFIG.brandName}! I want to check tiffin delivery availability in my area in Haryana.`
  );

  const cityWhatsAppUrl = getWhatsAppUrl(
    `Namaste ${SITE_CONFIG.brandName}! I want to book a tiffin in ${activeCity.name} (${activeCity.district}, Haryana). Please share today's menu and start date.`
  );

  return (
    <section id="service-map" className="scroll-mt-20 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1B6B3A]/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#1B6B3A]">
              <Navigation className="h-3.5 w-3.5" />
              Live Haryana Coverage Map
            </span>
            <h2 className="mt-3 font-serif text-3xl font-bold tracking-tight text-[#241A13] sm:text-4xl">
              Where We Deliver Across Haryana
            </h2>
            <p className="mt-2 text-base text-[#5C4D42]">
              Click any shaded zone or city pin on the map, or search your city, sector, or
              pincode to check delivery slots and book instantly via Call or WhatsApp.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-[#5C4D42]">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E6D8C5] bg-white px-3 py-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#1B6B3A]" />
              Active Daily Delivery
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E6D8C5] bg-white px-3 py-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#D97706]" />
              Express Slots
            </span>
            <button
              type="button"
              onClick={handleResetView}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#E6D8C5] bg-[#F4ECE0] px-3 py-1.5 font-semibold text-[#241A13] transition hover:bg-[#EADBC6]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              View All Haryana
            </button>
          </div>
        </div>

        {/* Search + City Pills */}
        <div className="mt-8 rounded-2xl border border-[#E6D8C5] bg-white p-4 shadow-sm sm:p-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8B7869]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search city, sector, or pincode (e.g. Gurugram, Sector 14, Model Town, 124001)..."
                aria-label="Search Haryana service area"
                className="w-full rounded-xl border border-[#E6D8C5] bg-[#FBF7F0] py-2.5 pl-10 pr-4 text-sm text-[#241A13] placeholder:text-[#8B7869] focus:border-[#C85A17] focus:outline-none focus:ring-2 focus:ring-[#C85A17]/20"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {HARYANA_SERVICE_CITIES.map((city) => {
                const isSelected = selectedCity?.id === city.id;
                return (
                  <button
                    key={city.id}
                    type="button"
                    onClick={() => handleCitySelect(city)}
                    className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                      isSelected
                        ? "bg-[#C85A17] text-white shadow-sm"
                        : "border border-[#E6D8C5] bg-[#FBF7F0] text-[#241A13] hover:border-[#C85A17]/50 hover:bg-[#F4ECE0]"
                    }`}
                  >
                    {city.name}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Main Map + Active Zone Card */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Interactive Map (deferred until near viewport for fast initial paint) */}
          <div ref={mapTriggerRef} className="lg:col-span-7 xl:col-span-8">
            {mapVisible ? (
              <HaryanaLeafletMap
                selectedCity={selectedCity}
                onSelectCity={handleCitySelect}
                resetViewSignal={resetSignal}
              />
            ) : (
              <div className="flex h-[430px] w-full items-center justify-center rounded-2xl border border-[#E6D8C5] bg-[#F4ECE0] sm:h-[520px] lg:h-[580px]">
                <div className="flex flex-col items-center gap-3 text-center px-6">
                  <MapPin className="h-8 w-8 text-[#C85A17]" />
                  <p className="text-sm font-semibold text-[#241A13]">
                    Interactive Haryana Delivery Map
                  </p>
                  <button
                    type="button"
                    onClick={() => setShouldLoadMap(true)}
                    className="rounded-xl bg-[#C85A17] px-4 py-2 text-xs font-semibold text-white hover:bg-[#A9480F]"
                  >
                    Load Map Now
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Right Sidebar: Selected Zone Details + Matching Areas */}
          <div className="flex flex-col gap-5 lg:col-span-5 xl:col-span-4">
            {/* Active Selected City Card */}
            <div className="rounded-2xl border border-[#E6D8C5] bg-white p-5 shadow-sm">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#C85A17]">
                    {selectedCity ? "Selected Coverage Zone" : "Featured Service Hub"}
                  </p>
                  <h3 className="mt-1 font-serif text-2xl font-bold text-[#241A13]">
                    {activeCity.name}{" "}
                    <span className="text-base font-normal text-[#8B7869]">
                      ({activeCity.hindiName})
                    </span>
                  </h3>
                  <p className="mt-0.5 text-xs text-[#5C4D42]">{activeCity.hubName}</p>
                </div>

                <span
                  className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold ${
                    activeCity.status === "Active Daily"
                      ? "bg-[#DCFCE7] text-[#166534]"
                      : "bg-[#FEF3C7] text-[#92400E]"
                  }`}
                >
                  {activeCity.status}
                </span>
              </div>

              {/* Delivery Schedule */}
              <div className="mt-4 grid grid-cols-2 gap-2.5 rounded-xl bg-[#FBF7F0] p-3.5 text-xs">
                <div>
                  <span className="flex items-center gap-1 font-semibold text-[#241A13]">
                    <Clock className="h-3.5 w-3.5 text-[#C85A17]" />
                    Lunch Slot
                  </span>
                  <p className="mt-1 text-[#5C4D42]">{activeCity.lunchSlot}</p>
                </div>
                <div>
                  <span className="flex items-center gap-1 font-semibold text-[#241A13]">
                    <Clock className="h-3.5 w-3.5 text-[#C85A17]" />
                    Dinner Slot
                  </span>
                  <p className="mt-1 text-[#5C4D42]">{activeCity.dinnerSlot}</p>
                </div>
                <div className="col-span-2 border-t border-[#E6D8C5] pt-2 text-[11px] text-[#5C4D42]">
                  <strong>Order Cutoff:</strong> {activeCity.cutoffTime} •{" "}
                  <strong>Radius:</strong> {activeCity.radiusKm} km
                </div>
              </div>

              {/* Covered Localities */}
              <div className="mt-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#5C4D42]">
                  Covered Sectors & Localities
                </p>
                <ul className="mt-2 grid grid-cols-1 gap-1.5 sm:grid-cols-2 lg:grid-cols-1">
                  {activeCity.localities.map((loc) => (
                    <li
                      key={loc}
                      className="flex items-center gap-2 text-sm text-[#241A13]"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#1B6B3A]" />
                      <span>{loc}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-2.5 text-xs text-[#5C4D42]">
                  <strong>Pincodes:</strong> {activeCity.pincodes.join(", ")}
                </p>
              </div>

              {/* Direct Call & WhatsApp Buttons for Selected City */}
              <div className="mt-5 grid grid-cols-2 gap-2.5">
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#C85A17] px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#A9480F]"
                >
                  <Phone className="h-4 w-4" />
                  Call Now
                </a>
                <a
                  href={cityWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#16A34A] px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#15803D]"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp
                </a>
              </div>
            </div>

            {/* Matching Search List / Quick Jump */}
            <div className="flex-1 rounded-2xl border border-[#E6D8C5] bg-white p-4 shadow-sm">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-bold text-[#241A13]">
                  {query.trim()
                    ? `Matching Areas (${filteredCities.length})`
                    : "All Haryana Service Cities (12)"}
                </h4>
                {query.trim() && (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    className="text-xs font-semibold text-[#C85A17] hover:underline"
                  >
                    Clear
                  </button>
                )}
              </div>

              {filteredCities.length > 0 ? (
                <div className="mt-3 max-h-[210px] space-y-2 overflow-y-auto pr-1">
                  {filteredCities.map((city) => {
                    const isSelected = selectedCity?.id === city.id;
                    return (
                      <button
                        key={city.id}
                        type="button"
                        onClick={() => handleCitySelect(city)}
                        className={`flex w-full items-center justify-between rounded-xl border px-3 py-2 text-left transition ${
                          isSelected
                            ? "border-[#C85A17] bg-[#C85A17]/8"
                            : "border-[#EFE6D8] bg-[#FBF7F0] hover:border-[#C85A17]/40"
                        }`}
                      >
                        <div>
                          <p className="text-sm font-semibold text-[#241A13]">{city.name}</p>
                          <p className="text-xs text-[#5C4D42]">
                            {city.localities.slice(0, 2).join(" • ")}
                          </p>
                        </div>
                        <span className="shrink-0 text-xs font-semibold text-[#C85A17]">
                          View Zone →
                        </span>
                      </button>
                    );
                  })}
                </div>
              ) : (
                <div className="mt-3 rounded-xl border border-dashed border-[#D8C6B0] bg-[#FBF7F0] p-4 text-center">
                  <p className="text-sm font-medium text-[#241A13]">
                    Area &ldquo;{query}&rdquo; not listed above?
                  </p>
                  <p className="mt-1 text-xs text-[#5C4D42]">
                    We regularly add nearby sectors & hostels across Haryana. Message us on
                    WhatsApp to confirm doorstep delivery!
                  </p>
                  <a
                    href={customInquiryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-[#16A34A] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#15803D]"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    Check Availability on WhatsApp
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
