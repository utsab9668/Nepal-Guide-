import ClimbingDetailPage from "@/components/shared/ClimbingDetailPage";
import { lobuchePeak } from "@/lib/everest-peaks";

export const metadata = {
  title: "Lobuche Peak Climbing | Nepal Treks",
  description:
    "Climb Lobuche East (6,119m) on a 15-day expedition with a real summit ridge. Full itinerary, fixed departures, route map and altitude chart included.",
};

export default function LobuchePeakPage() {
  return <ClimbingDetailPage {...lobuchePeak} />;
}
