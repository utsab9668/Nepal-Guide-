import ClimbingDetailPage from "@/components/shared/ClimbingDetailPage";
import { meraPeak } from "@/lib/everest-peaks";

export const metadata = {
  title: "Mera Peak Climbing (6,476m) | Nepal Treks",
  description:
    "Climb Nepal's highest trekking peak on a 16-day expedition through the Hinku valley. Full itinerary, fixed departures, route map, FAQ and altitude chart.",
};

export default function MeraPeakPage() {
  return <ClimbingDetailPage {...meraPeak} />;
}
