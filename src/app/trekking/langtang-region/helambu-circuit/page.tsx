import ClimbingDetailPage from "@/components/shared/ClimbingDetailPage";
import { helambu } from "@/lib/langtang-treks";

export const metadata = {
  title: "Helambu Circuit | Nepal Treks",
  description: "Helambu Circuit — Full itinerary, altitude profile chart, Google route map, fixed departures, includes/excludes, useful info and FAQ.",
};

export default function Page() {
  return <ClimbingDetailPage {...helambu} />;
}

