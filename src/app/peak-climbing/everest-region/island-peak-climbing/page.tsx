import ClimbingDetailPage from "@/components/shared/ClimbingDetailPage";
import { islandPeak } from "@/lib/everest-peaks";

export const metadata = {
  title: "Climbing Island Peak (6,189m) | Nepal Treks",
  description:
    "Climb Nepal's most popular trekking peak on a 14-day expedition. Full itinerary, fixed departures, route map, FAQ and altitude chart included.",
};

export default function IslandPeakPage() {
  return <ClimbingDetailPage {...islandPeak} />;
}
