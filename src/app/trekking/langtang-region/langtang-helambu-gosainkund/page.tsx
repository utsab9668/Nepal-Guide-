import ClimbingDetailPage from "@/components/shared/ClimbingDetailPage";
import { langtangHelambuGosainkund } from "@/lib/langtang-treks";

export const metadata = {
  title: "Langtang-Helambu-Gosainkund | Nepal Treks",
  description: "Langtang-Helambu-Gosainkund — Full itinerary, altitude profile chart, Google route map, fixed departures, includes/excludes, useful info and FAQ.",
};

export default function Page() {
  return <ClimbingDetailPage {...langtangHelambuGosainkund} />;
}

