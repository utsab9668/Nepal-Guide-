import ClimbingDetailPage from "@/components/shared/ClimbingDetailPage";
import { meraIslandTwo } from "@/lib/everest-peaks";

export const metadata = {
  title: "Mera and Island Two Peak Climbing | Nepal Treks",
  description:
    "Climb Mera Peak and Island Peak, linked by the Amphu Lapcha pass, on a 22-day expedition. Full itinerary, fixed departures, route map and altitude chart.",
};

export default function MeraIslandTwoPage() {
  return <ClimbingDetailPage {...meraIslandTwo} />;
}
