import ClimbingDetailPage from "@/components/shared/ClimbingDetailPage";
import { tsumValley } from "@/lib/manaslu-treks";

export const metadata = {
  title: "Tsum Valley Trek | Nepal Treks",
  description: "Tsum Valley Trek — Full itinerary, altitude profile chart, Google route map, fixed departures, includes/excludes, useful info and FAQ.",
};

export default function Page() {
  return <ClimbingDetailPage {...tsumValley} />;
}

