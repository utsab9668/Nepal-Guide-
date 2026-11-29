import ClimbingDetailPage from "@/components/shared/ClimbingDetailPage";
import { abcTrek } from "@/lib/annapurna-treks";

export const metadata = {
  title: "Annapurna Base Camp Trek | Nepal Treks",
  description: "Annapurna Base Camp Trek — Full itinerary, altitude profile chart, Google route map, fixed departures, includes/excludes, useful info and FAQ.",
};

export default function Page() {
  return <ClimbingDetailPage {...abcTrek} />;
}

