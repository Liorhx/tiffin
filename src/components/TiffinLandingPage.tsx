"use client";

import { useState, type ReactNode } from "react";
import { ServiceCity } from "@/data/tiffinConfig";
import Navbar from "./Navbar";
import HeroSection from "./HeroSection";
import FreshKitchenShowcase from "./FreshKitchenShowcase";
import ServiceAreaSection from "./ServiceAreaSection";
import PlansSection from "./PlansAndMenuSection";
import FooterAndStickyBar from "./FooterAndStickyBar";

interface TiffinLandingPageProps {
  weeklyMenuSlot: ReactNode;
}

export default function TiffinLandingPage({
  weeklyMenuSlot,
}: TiffinLandingPageProps) {
  const [selectedCity, setSelectedCity] = useState<ServiceCity | null>(null);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar selectedCity={selectedCity} />
      <main className="flex-1">
        <HeroSection selectedCity={selectedCity} />
        <FreshKitchenShowcase selectedCity={selectedCity} />
        <ServiceAreaSection
          selectedCity={selectedCity}
          onSelectCity={setSelectedCity}
        />
        <PlansSection selectedCity={selectedCity} />
        {weeklyMenuSlot}
      </main>
      <FooterAndStickyBar
        selectedCity={selectedCity}
        onSelectCity={setSelectedCity}
      />
    </div>
  );
}
