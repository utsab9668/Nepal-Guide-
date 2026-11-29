import ClimbingDetailPage from "@/components/shared/ClimbingDetailPage";
import { rolwalingValley } from "@/lib/rolwaling-treks";

export const metadata = {
  title: "Rolwaling Valley Trek | Nepal Treks",
  description: "Rolwaling Valley Trek — Full itinerary, altitude profile chart, Google route map, fixed departures, includes/excludes, useful info and FAQ.",
};

export default function Page() {
  return <ClimbingDetailPage {...rolwalingValley} />;
}

