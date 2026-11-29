import ClimbingDetailPage from "@/components/shared/ClimbingDetailPage";
import { manasluBasecamp } from "@/lib/manaslu-treks";

export const metadata = {
  title: "Manaslu Base Camp Trek | Nepal Treks",
  description: "Manaslu Base Camp Trek — Full itinerary, altitude profile chart, Google route map, fixed departures, includes/excludes, useful info and FAQ.",
};

export default function Page() {
  return <ClimbingDetailPage {...manasluBasecamp} />;
}

