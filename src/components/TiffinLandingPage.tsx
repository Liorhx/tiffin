"use client";

import { useState } from "react";
import { ServiceCity } from "@/data/tiffinConfig";
import Navbar from "./Navbar";
import HeroSection from "./HeroSection";
import ServiceAreaSection from "./ServiceAreaSection";
import PlansAndMenuSection from "./PlansAndMenuSection";
import FooterAndStickyBar from "./FooterAndStickyBar";

export default function TiffinLandingPage() {
  const [selectedCity, setSelectedCity] = useState<ServiceCity | null>(null);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar selectedCity={selectedCity} />
      <main className="flex-1">
        <HeroSection selectedCity={selectedCity} />
        <ServiceAreaSection
          selectedCity={selectedCity}
          onSelectCity={setSelectedCity}
        />
        <PlansAndMenuSection selectedCity={selectedCity} />
      </main>
      <FooterAndStickyBar
        selectedCity={selectedCity}
        onSelectCity={setSelectedCity}
      />
    </div>
  );
}
