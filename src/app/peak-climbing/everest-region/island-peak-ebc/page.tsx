import ClimbingDetailPage from "@/components/shared/ClimbingDetailPage";
import { islandPeakEbc } from "@/lib/everest-peaks";

export const metadata = {
  title: "Island Peak Climbing with Everest Base Camp | Nepal Treks",
  description:
    "Stand at Everest Base Camp, watch sunrise from Kala Patthar, then summit Island Peak on a 17-day trip. Full itinerary, fixed departures and altitude chart.",
};

export default function IslandPeakEbcPage() {
  return <ClimbingDetailPage {...islandPeakEbc} />;
}
