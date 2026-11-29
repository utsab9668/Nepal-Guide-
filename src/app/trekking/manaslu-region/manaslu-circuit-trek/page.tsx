import ClimbingDetailPage from "@/components/shared/ClimbingDetailPage";
import { manasluCircuit } from "@/lib/manaslu-treks";

export const metadata = {
  title: "Manaslu Circuit Trek | Nepal Treks",
  description: "Manaslu Circuit Trek — Full itinerary, altitude profile chart, Google route map, fixed departures, includes/excludes, useful info and FAQ.",
};

export default function Page() {
  return <ClimbingDetailPage {...manasluCircuit} />;
}

