import ClimbingDetailPage from "@/components/shared/ClimbingDetailPage";
import { khopraRidge } from "@/lib/annapurna-treks";

export const metadata = {
  title: "Khopra Ridge Trek | Nepal Treks",
  description: "Khopra Ridge Trek — Full itinerary, altitude profile chart, Google route map, fixed departures, includes/excludes, useful info and FAQ.",
};

export default function Page() {
  return <ClimbingDetailPage {...khopraRidge} />;
}

