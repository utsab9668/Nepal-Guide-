import ClimbingDetailPage from "@/components/shared/ClimbingDetailPage";
import { langtangValley } from "@/lib/langtang-treks";

export const metadata = {
  title: "Langtang Valley Trek | Nepal Treks",
  description: "Langtang Valley Trek — Full itinerary, altitude profile chart, Google route map, fixed departures, includes/excludes, useful info and FAQ.",
};

export default function Page() {
  return <ClimbingDetailPage {...langtangValley} />;
}

