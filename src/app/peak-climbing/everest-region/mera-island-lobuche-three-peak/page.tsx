import ClimbingDetailPage from "@/components/shared/ClimbingDetailPage";
import { meraIslandLobucheThree } from "@/lib/everest-peaks";

export const metadata = {
  title: "Mera, Island & Lobuche Three Peak Climbing | Nepal Treks",
  description:
    "The ultimate 26-day Khumbu expedition: summit Mera Peak, cross the Amphu Lapcha, then climb Island Peak and Lobuche East. Full itinerary, departures and altitude chart.",
};

export default function MeraIslandLobuchePage() {
  return <ClimbingDetailPage {...meraIslandLobucheThree} />;
}
