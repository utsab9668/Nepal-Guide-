import ClimbingDetailPage from "@/components/shared/ClimbingDetailPage";
import { gosainkund } from "@/lib/langtang-treks";

export const metadata = {
  title: "Gosainkund Trek | Nepal Treks",
  description: "Gosainkund Trek — Full itinerary, altitude profile chart, Google route map, fixed departures, includes/excludes, useful info and FAQ.",
};

export default function Page() {
  return <ClimbingDetailPage {...gosainkund} />;
}

