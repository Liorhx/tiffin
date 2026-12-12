"use client";

import { useState } from "react";
import { Menu, MessageCircle, Phone, UtensilsCrossed, X } from "lucide-react";
import { SITE_CONFIG, ServiceCity, getWhatsAppUrl } from "@/data/tiffinConfig";

interface NavbarProps {
  selectedCity: ServiceCity | null;
}

export default function Navbar({ selectedCity }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const waUrl = getWhatsAppUrl(
    selectedCity
      ? `Namaste ${SITE_CONFIG.brandName}! I want to enquire about tiffin delivery in ${selectedCity.name}, Haryana.`
      : `Namaste ${SITE_CONFIG.brandName}! I want to book a homemade tiffin service in Haryana.`
  );

  const navLinks = [
    { href: "#service-map", label: "Haryana Map" },
    { href: "#plans", label: "Tiffin Plans" },
    { href: "#weekly-menu", label: "Weekly Menu" },
    { href: "#how-it-works", label: "How It Works" },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-[#E6D8C5] bg-[#FBF7F0]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand */}
        <a href="#" className="flex items-center gap-2.5">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#C85A17] text-white shadow-sm">
            <UtensilsCrossed className="h-5 w-5" />
          </span>
          <div>
            <span className="block font-serif text-lg font-bold leading-tight text-[#241A13]">
              {SITE_CONFIG.brandName}
            </span>
            <span className="block text-[11px] font-medium text-[#5C4D42]">
              Pure Veg • Across Haryana
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-7 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-semibold text-[#5C4D42] transition hover:text-[#C85A17]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop Call & WhatsApp */}
        <div className="hidden items-center gap-2.5 md:flex">
          <a
            href={SITE_CONFIG.phoneHref}
            className="inline-flex items-center gap-2 rounded-xl border border-[#C85A17] bg-white px-4 py-2 text-sm font-semibold text-[#C85A17] transition hover:bg-[#C85A17] hover:text-white"
          >
            <Phone className="h-4 w-4" />
            <span>{SITE_CONFIG.phoneDisplay}</span>
          </a>
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-[#16A34A] px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-[#15803D]"
          >
            <MessageCircle className="h-4 w-4" />
            <span>WhatsApp</span>
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className="inline-flex items-center justify-center rounded-xl border border-[#E6D8C5] bg-white p-2 text-[#241A13] md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="border-t border-[#E6D8C5] bg-white px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-2 py-1.5 text-sm font-semibold text-[#241A13] hover:bg-[#FBF7F0]"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 grid grid-cols-2 gap-2.5">
            <a
              href={SITE_CONFIG.phoneHref}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#C85A17] px-3 py-2.5 text-sm font-semibold text-white"
            >
              <Phone className="h-4 w-4" />
              Call Now
            </a>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#16A34A] px-3 py-2.5 text-sm font-semibold text-white"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
