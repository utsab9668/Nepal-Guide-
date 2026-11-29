import ClimbingDetailPage from "@/components/shared/ClimbingDetailPage";
import { poonHill } from "@/lib/annapurna-treks";

export const metadata = {
  title: "Poon Hill & Ghorepani Trek | Nepal Treks",
  description: "Poon Hill & Ghorepani Trek — Full itinerary, altitude profile chart, Google route map, fixed departures, includes/excludes, useful info and FAQ.",
};

export default function Page() {
  return <ClimbingDetailPage {...poonHill} />;
}

