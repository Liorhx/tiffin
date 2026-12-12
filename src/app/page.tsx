import TiffinLandingPage from "@/components/TiffinLandingPage";
import WeeklyMenuSection from "@/components/WeeklyMenuSection";

export const dynamic = "force-static";

export default function Home() {
  return <TiffinLandingPage weeklyMenuSlot={<WeeklyMenuSection />} />;
}
