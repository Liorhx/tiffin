"use client";

import { useEffect, useRef } from "react";
import "leaflet/dist/leaflet.css";
import type L from "leaflet";
import {
  HARYANA_SERVICE_CITIES,
  SITE_CONFIG,
  ServiceCity,
  getWhatsAppUrl,
} from "@/data/tiffinConfig";

interface HaryanaLeafletMapProps {
  selectedCity: ServiceCity | null;
  onSelectCity: (city: ServiceCity) => void;
  resetViewSignal: number;
}

// Approximate Haryana service corridor polygon to frame the state visually
const HARYANA_CORRIDOR_COORDS: [number, number][] = [
  [30.82, 76.85], // Kalka / Panchkula North
  [30.55, 77.28], // Yamunanagar East
  [29.95, 77.15], // Karnal East
  [29.38, 77.15], // Panipat East
  [28.92, 77.18], // Sonipat / Kundli
  [28.45, 77.42], // Faridabad East
  [28.08, 77.32], // Palwal South-East
  [28.05, 76.45], // Rewari / Bawal South
  [28.48, 75.95], // Charkhi Dadri / Bhiwani West
  [29.18, 75.38], // Hisar West
  [29.65, 75.85], // Jind / Narwana
  [30.15, 76.42], // Kaithal / Kurukshetra
  [30.48, 76.68], // Ambala North-West
];

export default function HaryanaLeafletMap({
  selectedCity,
  onSelectCity,
  resetViewSignal,
}: HaryanaLeafletMapProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markersRef = useRef<Map<string, L.Marker>>(new Map());
  const circlesRef = useRef<Map<string, L.Circle>>(new Map());
  const leafletRef = useRef<typeof L | null>(null);
  const onSelectCityRef = useRef(onSelectCity);

  useEffect(() => {
    onSelectCityRef.current = onSelectCity;
  }, [onSelectCity]);

  useEffect(() => {
    let isMounted = true;
    const markers = markersRef.current;
    const circles = circlesRef.current;

    async function initMap() {
      if (!containerRef.current || mapRef.current) return;

      const leafletModule = await import("leaflet");
      const L = leafletModule.default;
      if (!isMounted || !containerRef.current) return;

      leafletRef.current = L;

      const map = L.map(containerRef.current, {
        center: [29.22, 76.65],
        zoom: 8,
        minZoom: 7,
        maxZoom: 15,
        scrollWheelZoom: false,
      });

      mapRef.current = map;

      L.tileLayer("https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png", {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
        subdomains: "abcd",
        maxZoom: 19,
      }).addTo(map);

      // Haryana service corridor boundary overlay
      L.polygon(HARYANA_CORRIDOR_COORDS, {
        color: "#C85A17",
        weight: 2,
        dashArray: "6 6",
        fillColor: "#C85A17",
        fillOpacity: 0.05,
        interactive: false,
      }).addTo(map);

      // Render shaded delivery radius zones + custom pins for each Haryana city
      HARYANA_SERVICE_CITIES.forEach((city) => {
        const isActiveDaily = city.status === "Active Daily";
        const baseColor = isActiveDaily ? "#1B6B3A" : "#D97706";

        const circle = L.circle([city.lat, city.lng], {
          radius: city.radiusKm * 1000,
          color: baseColor,
          weight: 1.5,
          fillColor: baseColor,
          fillOpacity: 0.16,
        }).addTo(map);

        circle.on("click", () => {
          onSelectCityRef.current(city);
        });

        circlesRef.current.set(city.id, circle);

        const icon = createCityIcon(L, city, false);
        const marker = L.marker([city.lat, city.lng], { icon }).addTo(map);

        const waUrl = getWhatsAppUrl(
          `Namaste ${SITE_CONFIG.brandName}! I would like to start a tiffin service in ${city.name} (Haryana). Please share details.`
        );

        const popupHtml = `
          <div style="min-width: 220px; padding: 6px 4px; font-family: inherit;">
            <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; margin-bottom:4px;">
              <strong style="font-size:15px; color:#241A13;">${city.name}</strong>
              <span style="font-size:11px; font-weight:600; padding:2px 8px; border-radius:999px; background:${
                isActiveDaily ? "#DCFCE7" : "#FEF3C7"
              }; color:${isActiveDaily ? "#166534" : "#92400E"};">
                ${city.status}
              </span>
            </div>
            <div style="font-size:12px; color:#5C4D42; margin-bottom:6px;">
              Coverage: <strong>${city.radiusKm} km</strong> radius • ${city.localities.slice(0, 3).join(", ")}
            </div>
            <div style="font-size:11px; color:#5C4D42; background:#FBF7F0; padding:6px 8px; border-radius:8px; margin-bottom:8px;">
              <div><strong>Lunch:</strong> ${city.lunchSlot}</div>
              <div><strong>Dinner:</strong> ${city.dinnerSlot}</div>
            </div>
            <div style="display:flex; gap:6px;">
              <a href="${SITE_CONFIG.phoneHref}" style="flex:1; text-align:center; background:#C85A17; color:#fff; font-size:12px; font-weight:600; padding:6px 8px; border-radius:8px; text-decoration:none;">
                Call Now
              </a>
              <a href="${waUrl}" target="_blank" rel="noopener noreferrer" style="flex:1; text-align:center; background:#16A34A; color:#fff; font-size:12px; font-weight:600; padding:6px 8px; border-radius:8px; text-decoration:none;">
                WhatsApp
              </a>
            </div>
          </div>
        `;

        marker.bindPopup(popupHtml, {
          className: "haryana-map-popup",
          offset: [0, -10],
        });

        marker.on("click", () => {
          onSelectCityRef.current(city);
        });

        markersRef.current.set(city.id, marker);
      });
    }

    initMap();

    return () => {
      isMounted = false;
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
      markers.clear();
      circles.clear();
    };
  }, []);

  // Update visual highlight & flyTo when selectedCity changes
  useEffect(() => {
    const map = mapRef.current;
    const L = leafletRef.current;
    if (!map || !L) return;

    HARYANA_SERVICE_CITIES.forEach((city) => {
      const isSelected = selectedCity?.id === city.id;
      const isActiveDaily = city.status === "Active Daily";
      const baseColor = isSelected ? "#C85A17" : isActiveDaily ? "#1B6B3A" : "#D97706";

      const circle = circlesRef.current.get(city.id);
      if (circle) {
        circle.setStyle({
          color: baseColor,
          weight: isSelected ? 2.5 : 1.5,
          fillColor: baseColor,
          fillOpacity: isSelected ? 0.28 : 0.14,
        });
      }

      const marker = markersRef.current.get(city.id);
      if (marker) {
        marker.setIcon(createCityIcon(L, city, isSelected));
        marker.setZIndexOffset(isSelected ? 500 : 0);
      }
    });

    if (selectedCity) {
      map.flyTo([selectedCity.lat, selectedCity.lng], 11, {
        duration: 0.85,
      });
      const marker = markersRef.current.get(selectedCity.id);
      if (marker) {
        marker.openPopup();
      }
    }
  }, [selectedCity]);

  // Reset map to show all of Haryana when user clicks "Show All Haryana"
  useEffect(() => {
    const map = mapRef.current;
    if (!map || resetViewSignal === 0) return;
    map.closePopup();
    map.flyTo([29.22, 76.65], 8, { duration: 0.8 });
  }, [resetViewSignal]);

  return (
    <div className="relative h-full w-full overflow-hidden rounded-2xl border border-[#E6D8C5]">
      <div ref={containerRef} className="h-[310px] w-full sm:h-[480px] lg:h-[560px]" />
    </div>
  );
}

function createCityIcon(LInstance: typeof L, city: ServiceCity, isSelected: boolean) {
  const isActiveDaily = city.status === "Active Daily";
  const pinColor = isSelected ? "#C85A17" : isActiveDaily ? "#1B6B3A" : "#D97706";

  return LInstance.divIcon({
    className: "custom-city-pin",
    iconSize: [120, 36],
    iconAnchor: [16, 18],
    html: `
      <div style="display:inline-flex; align-items:center; gap:6px; cursor:pointer;">
        <span style="
          display:inline-flex;
          align-items:center;
          justify-content:center;
          width:${isSelected ? "28px" : "22px"};
          height:${isSelected ? "28px" : "22px"};
          border-radius:999px;
          background:${pinColor};
          border:2.5px solid #ffffff;
          box-shadow:0 3px 10px rgba(36,26,19,0.32);
          transition:all 0.2s ease;
        ">
          <span style="width:7px; height:7px; border-radius:999px; background:#ffffff;"></span>
        </span>
        <span style="
          background:${isSelected ? "#241A13" : "rgba(255,255,255,0.95)"};
          color:${isSelected ? "#ffffff" : "#241A13"};
          font-size:11px;
          font-weight:700;
          padding:3px 8px;
          border-radius:999px;
          border:1px solid ${isSelected ? "#241A13" : "#E6D8C5"};
          box-shadow:0 2px 8px rgba(36,26,19,0.12);
          white-space:nowrap;
        ">
          ${city.name}
        </span>
      </div>
    `,
  });
}
