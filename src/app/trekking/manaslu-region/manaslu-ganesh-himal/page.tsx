import ClimbingDetailPage from "@/components/shared/ClimbingDetailPage";
import { manasluGanesh } from "@/lib/manaslu-treks";

export const metadata = {
  title: "Manaslu-Ganesh Himal Trek | Nepal Treks",
  description: "Manaslu-Ganesh Himal Trek — Full itinerary, altitude profile chart, Google route map, fixed departures, includes/excludes, useful info and FAQ.",
};

export default function Page() {
  return <ClimbingDetailPage {...manasluGanesh} />;
}

