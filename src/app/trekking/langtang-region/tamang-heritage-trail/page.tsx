import ClimbingDetailPage from "@/components/shared/ClimbingDetailPage";
import { tamangHeritage } from "@/lib/langtang-treks";

export const metadata = {
  title: "Tamang Heritage Trail | Nepal Treks",
  description: "Tamang Heritage Trail — Full itinerary, altitude profile chart, Google route map, fixed departures, includes/excludes, useful info and FAQ.",
};

export default function Page() {
  return <ClimbingDetailPage {...tamangHeritage} />;
}

