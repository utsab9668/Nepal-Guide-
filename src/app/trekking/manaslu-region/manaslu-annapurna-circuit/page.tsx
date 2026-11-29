import ClimbingDetailPage from "@/components/shared/ClimbingDetailPage";
import { manasluAnnapurna } from "@/lib/manaslu-treks";

export const metadata = {
  title: "Manaslu-Annapurna Circuit | Nepal Treks",
  description: "Manaslu-Annapurna Circuit — Full itinerary, altitude profile chart, Google route map, fixed departures, includes/excludes, useful info and FAQ.",
};

export default function Page() {
  return <ClimbingDetailPage {...manasluAnnapurna} />;
}

