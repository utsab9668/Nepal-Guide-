import ClimbingDetailPage from "@/components/shared/ClimbingDetailPage";
import { rolwalingKhumbu } from "@/lib/rolwaling-treks";

export const metadata = {
  title: "Rolwaling-Khumbu Traverse | Nepal Treks",
  description: "Rolwaling-Khumbu Traverse — Full itinerary, altitude profile chart, Google route map, fixed departures, includes/excludes, useful info and FAQ.",
};

export default function Page() {
  return <ClimbingDetailPage {...rolwalingKhumbu} />;
}

