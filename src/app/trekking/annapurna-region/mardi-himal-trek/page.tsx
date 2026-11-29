import ClimbingDetailPage from "@/components/shared/ClimbingDetailPage";
import { mardiHimalTrek } from "@/lib/annapurna-treks";

export const metadata = {
  title: "Mardi Himal Trek | Nepal Treks",
  description: "Mardi Himal Trek — Full itinerary, altitude profile chart, Google route map, fixed departures, includes/excludes, useful info and FAQ.",
};

export default function Page() {
  return <ClimbingDetailPage {...mardiHimalTrek} />;
}

