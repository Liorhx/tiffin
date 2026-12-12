export interface ServiceCity {
  id: string;
  name: string;
  hindiName: string;
  district: string;
  lat: number;
  lng: number;
  radiusKm: number;
  pincodes: string[];
  localities: string[];
  lunchSlot: string;
  dinnerSlot: string;
  cutoffTime: string;
  hubName: string;
  status: "Active Daily" | "Express Slots";
}

export interface TiffinPlan {
  id: string;
  name: string;
  tagline: string;
  priceMonthly: string;
  pricePerMeal: string;
  badge?: string;
  popular?: boolean;
  includes: string[];
  idealFor: string;
}

export interface WeeklyMenuDay {
  day: string;
  lunch: string;
  dinner: string;
}

export const SITE_CONFIG = {
  brandName: "Haryana Rasoi Tiffin",
  tagline: "Shuddh Ghar Ka Khana • Delivered Fresh Across Haryana",
  phoneDisplay: "+91 98120 12345",
  phoneHref: "tel:+919812012345",
  whatsappNumber: "919812012345", // Country code + number without '+'
  serviceHours: "7:00 AM – 9:30 PM (Mon – Sun)",
  headquarters: "Sector 14, Rohtak & Haryana Regional Kitchens",
  email: "orders@haryanarasoi.in",
};

export function getWhatsAppUrl(message: string): string {
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const HARYANA_SERVICE_CITIES: ServiceCity[] = [
  {
    id: "gurugram",
    name: "Gurugram",
    hindiName: "गुरुग्राम",
    district: "Gurugram",
    lat: 28.4595,
    lng: 77.0266,
    radiusKm: 13,
    pincodes: ["122001", "122002", "122003", "122009", "122018"],
    localities: [
      "Sector 14 & 15",
      "DLF Phase 1–5",
      "Sushant Lok",
      "Sohna Road",
      "Cyber City & Udyog Vihar",
      "Palam Vihar",
    ],
    lunchSlot: "12:00 PM – 1:30 PM",
    dinnerSlot: "7:30 PM – 9:00 PM",
    cutoffTime: "10:00 AM (Lunch) / 5:00 PM (Dinner)",
    hubName: "Sector 14 Central Kitchen, Gurugram",
    status: "Active Daily",
  },
  {
    id: "faridabad",
    name: "Faridabad",
    hindiName: "फरीदाबाद",
    district: "Faridabad",
    lat: 28.4089,
    lng: 77.3178,
    radiusKm: 12,
    pincodes: ["121001", "121002", "121003", "121006", "121007"],
    localities: [
      "NIT Faridabad",
      "Sector 15, 16 & 21",
      "Greater Faridabad (Neharpar)",
      "Greenfields Colony",
      "Ballabgarh",
    ],
    lunchSlot: "12:15 PM – 1:45 PM",
    dinnerSlot: "7:30 PM – 9:00 PM",
    cutoffTime: "10:00 AM (Lunch) / 5:00 PM (Dinner)",
    hubName: "Sector 16 Kitchen Hub, Faridabad",
    status: "Active Daily",
  },
  {
    id: "rohtak",
    name: "Rohtak",
    hindiName: "रोहतक",
    district: "Rohtak",
    lat: 28.8955,
    lng: 76.6066,
    radiusKm: 10,
    pincodes: ["124001"],
    localities: [
      "Model Town",
      "Sector 1, 2, 3 & 4",
      "MDU Campus & PG Belt",
      "Civil Lines",
      "DLF Colony",
      "PGIMS Road",
    ],
    lunchSlot: "12:00 PM – 1:15 PM",
    dinnerSlot: "7:30 PM – 8:45 PM",
    cutoffTime: "10:30 AM (Lunch) / 5:30 PM (Dinner)",
    hubName: "Model Town Flagship Kitchen, Rohtak",
    status: "Active Daily",
  },
  {
    id: "hisar",
    name: "Hisar",
    hindiName: "हिसार",
    district: "Hisar",
    lat: 29.1492,
    lng: 75.7217,
    radiusKm: 10,
    pincodes: ["125001", "125004", "125005"],
    localities: [
      "Model Town",
      "Sector 14 & 16–17",
      "Urban Estate II",
      "HAU & GJU University Area",
      "Red Square Market",
    ],
    lunchSlot: "12:00 PM – 1:30 PM",
    dinnerSlot: "7:30 PM – 9:00 PM",
    cutoffTime: "10:15 AM (Lunch) / 5:15 PM (Dinner)",
    hubName: "Urban Estate Kitchen, Hisar",
    status: "Active Daily",
  },
  {
    id: "panipat",
    name: "Panipat",
    hindiName: "पानीपत",
    district: "Panipat",
    lat: 29.3909,
    lng: 76.9635,
    radiusKm: 9,
    pincodes: ["132103"],
    localities: [
      "Model Town",
      "Sector 11 & 12",
      "Sector 25 Industrial",
      "HUDA Sector 13–17",
      "GT Road & Bus Stand",
    ],
    lunchSlot: "12:15 PM – 1:30 PM",
    dinnerSlot: "7:30 PM – 9:00 PM",
    cutoffTime: "10:00 AM (Lunch) / 5:00 PM (Dinner)",
    hubName: "Sector 11 Kitchen, Panipat",
    status: "Active Daily",
  },
  {
    id: "karnal",
    name: "Karnal",
    hindiName: "करनाल",
    district: "Karnal",
    lat: 29.6857,
    lng: 76.9905,
    radiusKm: 9,
    pincodes: ["132001"],
    localities: [
      "Model Town",
      "Sector 7, 8, 9 & 13",
      "NDRI Campus Road",
      "Kunjpura Road",
      "Prem Nagar",
    ],
    lunchSlot: "12:15 PM – 1:30 PM",
    dinnerSlot: "7:30 PM – 8:50 PM",
    cutoffTime: "10:15 AM (Lunch) / 5:15 PM (Dinner)",
    hubName: "Sector 13 Kitchen, Karnal",
    status: "Active Daily",
  },
  {
    id: "sonipat",
    name: "Sonipat",
    hindiName: "सोनीपत",
    district: "Sonipat",
    lat: 28.9931,
    lng: 77.0151,
    radiusKm: 11,
    pincodes: ["131001", "131029"],
    localities: [
      "Sector 14 & 15",
      "Model Town",
      "Murthal & Kundli",
      "Rai Industrial Area",
      "O.P. Jindal / Ashoka Campus",
    ],
    lunchSlot: "12:15 PM – 1:45 PM",
    dinnerSlot: "7:30 PM – 9:00 PM",
    cutoffTime: "10:00 AM (Lunch) / 5:00 PM (Dinner)",
    hubName: "Sector 14 Kitchen, Sonipat",
    status: "Active Daily",
  },
  {
    id: "ambala",
    name: "Ambala",
    hindiName: "अंबाला",
    district: "Ambala",
    lat: 30.3782,
    lng: 76.7767,
    radiusKm: 10,
    pincodes: ["133001", "134003"],
    localities: [
      "Ambala Cantt",
      "Ambala City Model Town",
      "Sector 7, 8, 9 & 10",
      "Mahesh Nagar",
      "Babyal Road",
    ],
    lunchSlot: "12:15 PM – 1:30 PM",
    dinnerSlot: "7:30 PM – 9:00 PM",
    cutoffTime: "10:00 AM (Lunch) / 5:00 PM (Dinner)",
    hubName: "Ambala Cantt Rasoi Hub",
    status: "Active Daily",
  },
  {
    id: "panchkula",
    name: "Panchkula",
    hindiName: "पंचकूला",
    district: "Panchkula",
    lat: 30.6942,
    lng: 76.8606,
    radiusKm: 9,
    pincodes: ["134109", "134112", "134113"],
    localities: [
      "Sector 2 to Sector 21",
      "Mansa Devi Complex (MDC)",
      "Peer Muchalla border",
      "Pinjore & Kalka Highway",
    ],
    lunchSlot: "12:00 PM – 1:30 PM",
    dinnerSlot: "7:30 PM – 9:00 PM",
    cutoffTime: "10:00 AM (Lunch) / 5:00 PM (Dinner)",
    hubName: "Sector 11 Kitchen, Panchkula",
    status: "Active Daily",
  },
  {
    id: "kurukshetra",
    name: "Kurukshetra",
    hindiName: "कुरुक्षेत्र",
    district: "Kurukshetra",
    lat: 29.9695,
    lng: 76.8783,
    radiusKm: 8,
    pincodes: ["136118", "136119"],
    localities: [
      "Sector 7 & Sector 13",
      "KUK University Campus",
      "Thanesar",
      "Pipli",
      "NIT Kurukshetra",
    ],
    lunchSlot: "12:15 PM – 1:30 PM",
    dinnerSlot: "7:30 PM – 8:50 PM",
    cutoffTime: "10:00 AM (Lunch) / 5:00 PM (Dinner)",
    hubName: "Sector 7 Rasoi, Kurukshetra",
    status: "Express Slots",
  },
  {
    id: "rewari",
    name: "Rewari & Dharuhera",
    hindiName: "रेवाड़ी",
    district: "Rewari",
    lat: 28.192,
    lng: 76.6191,
    radiusKm: 11,
    pincodes: ["123401", "123106"],
    localities: [
      "Model Town Rewari",
      "Sector 1, 3 & 4",
      "Brass Market",
      "Dharuhera & Bawal Road",
    ],
    lunchSlot: "12:15 PM – 1:45 PM",
    dinnerSlot: "7:45 PM – 9:00 PM",
    cutoffTime: "10:00 AM (Lunch) / 5:00 PM (Dinner)",
    hubName: "Sector 3 Kitchen, Rewari",
    status: "Express Slots",
  },
  {
    id: "bahadurgarh",
    name: "Bahadurgarh & Jhajjar",
    hindiName: "बहादुरगढ़",
    district: "Jhajjar",
    lat: 28.6924,
    lng: 76.9239,
    radiusKm: 10,
    pincodes: ["124507", "124103"],
    localities: [
      "Sector 2, 6 & 9 Bahadurgarh",
      "Omaxe City",
      "MIE Industrial Area",
      "Jhajjar Civil Lines",
    ],
    lunchSlot: "12:15 PM – 1:45 PM",
    dinnerSlot: "7:30 PM – 9:00 PM",
    cutoffTime: "10:00 AM (Lunch) / 5:00 PM (Dinner)",
    hubName: "Sector 6 Kitchen, Bahadurgarh",
    status: "Active Daily",
  },
];

export const TIFFIN_PLANS: TiffinPlan[] = [
  {
    id: "trial",
    name: "3-Day Trial Dabba",
    tagline: "Taste our homestyle Haryana cooking before subscribing",
    priceMonthly: "₹270 / 3 meals",
    pricePerMeal: "₹90 per meal",
    badge: "No Commitment",
    includes: [
      "1 Seasonal Sabzi + 1 Dal / Kadhi",
      "4 Desi Ghee Phulkas + Jeera Rice",
      "Fresh Boondi Raita / Curd & Salad",
      "Zero delivery fee across active zones",
    ],
    idealFor: "First-time tasters & office trials",
  },
  {
    id: "monthly-single",
    name: "Standard Ghar Thali",
    tagline: "1 fresh meal daily (Lunch OR Dinner) • 26 Days",
    priceMonthly: "₹2,350 / month",
    pricePerMeal: "₹90 per meal",
    badge: "Most Popular",
    popular: true,
    includes: [
      "2 Sabzis / 1 Dal + 1 Dry Seasonal Veg",
      "5 Soft Desi Ghee Phulkas + Rice",
      "Curd / Raita / Chaach (Buttermilk)",
      "Pause & carry forward meals on WhatsApp",
      "Sunday Special Sweet Dish included",
    ],
    idealFor: "Working professionals, students & PG residents",
  },
  {
    id: "monthly-combo",
    name: "Full Day Rasoi Combo",
    tagline: "Both Lunch & Dinner delivered daily • 52 Meals",
    priceMonthly: "₹4,400 / month",
    pricePerMeal: "₹84 per meal",
    badge: "Best Value",
    includes: [
      "Freshly cooked Lunch & distinct Dinner menu",
      "5 Phulkas + Rice + Dal + Seasonal Sabzi",
      "Daily Salad, Homemade Achar & Raita",
      "Priority morning & evening delivery slots",
      "Flexible weekend pause anytime via call/WhatsApp",
    ],
    idealFor: "Hostelers, families & busy households",
  },
];

export const WEEKLY_MENU: WeeklyMenuDay[] = [
  {
    day: "Monday",
    lunch: "Rajma Masala, Jeera Aloo, Steamed Rice, 5 Ghee Phulka, Boondi Raita",
    dinner: "Dal Tadka, Mix Veg Seasonal, 5 Ghee Phulka, Green Salad",
  },
  {
    day: "Tuesday",
    lunch: "Haryanvi Kadhi Pakora, Aloo Jeera, Rice, 5 Phulka, Roasted Papad",
    dinner: "Moong Masoor Dal, Bhindi / Ghiya Masala, 5 Phulka, Curd",
  },
  {
    day: "Wednesday",
    lunch: "Chole Masala, Aloo Gobhi, Jeera Rice, 5 Phulka, Mint Raita",
    dinner: "Dal Makhani (Homestyle), Matar Paneer, 5 Phulka, Onion Salad",
  },
  {
    day: "Thursday",
    lunch: "Yellow Dal Fry, Baingan / Tinda Sabzi, Rice, 5 Phulka, Chaach",
    dinner: "Kala Chana Curry, Lauki Chana Dal, 5 Phulka, Fresh Curd",
  },
  {
    day: "Friday",
    lunch: "Punjabi Kadi / Dal Panchmel, Aloo Matar, Rice, 5 Phulka, Raita",
    dinner: "Arhar Dal Tadka, Kadhai Paneer / Mushroom, 5 Phulka, Salad",
  },
  {
    day: "Saturday",
    lunch: "Khichdi / Tehri Special, Aloo Chokha, Curd, Papad, Pickle",
    dinner: "Chana Dal Tadka, Sarson Saag / Seasonal Green, 5 Phulka",
  },
  {
    day: "Sunday",
    lunch: "Sunday Special: Shahi Paneer, Dal Tadka, Pulao, 5 Phulka, Gulab Jamun",
    dinner: "Light Home Thali: Moong Dal, Aloo Methi, 5 Phulka, Kheer / Halwa",
  },
];
