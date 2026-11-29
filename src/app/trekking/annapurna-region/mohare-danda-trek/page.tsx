import ClimbingDetailPage from "@/components/shared/ClimbingDetailPage";
import { mohareDanda } from "@/lib/annapurna-treks";

export const metadata = {
  title: "Mohare Danda Trek | Nepal Treks",
  description: "Mohare Danda Trek — Full itinerary, altitude profile chart, Google route map, fixed departures, includes/excludes, useful info and FAQ.",
};

export default function Page() {
  return <ClimbingDetailPage {...mohareDanda} />;
}

