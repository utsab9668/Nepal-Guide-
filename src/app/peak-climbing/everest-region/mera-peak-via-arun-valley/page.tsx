import ClimbingDetailPage from "@/components/shared/ClimbingDetailPage";
import { meraArunValley } from "@/lib/everest-peaks";

export const metadata = {
  title: "Mera Peak via Arun Valley | Nepal Treks",
  description:
    "Reach Mera Peak (6,476m) by the remote Arun Valley on a 21-day wilderness expedition. Full itinerary, fixed departures, route map and altitude chart.",
};

export default function MeraArunValleyPage() {
  return <ClimbingDetailPage {...meraArunValley} />;
}
