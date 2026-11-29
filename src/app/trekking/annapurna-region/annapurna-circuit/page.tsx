import ClimbingDetailPage from "@/components/shared/ClimbingDetailPage";
import { annapurnaCircuit } from "@/lib/annapurna-treks";

export const metadata = {
  title: "Annapurna Circuit Trek | Nepal Treks",
  description: "Annapurna Circuit Trek — Full itinerary, altitude profile chart, Google route map, fixed departures, includes/excludes, useful info and FAQ.",
};

export default function Page() {
  return <ClimbingDetailPage {...annapurnaCircuit} />;
}

