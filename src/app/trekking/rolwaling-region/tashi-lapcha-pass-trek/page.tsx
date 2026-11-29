import ClimbingDetailPage from "@/components/shared/ClimbingDetailPage";
import { tashiLapchaTrek } from "@/lib/rolwaling-treks";

export const metadata = {
  title: "Tashi Lapcha Pass Trek | Nepal Treks",
  description: "Tashi Lapcha Pass Trek — Full itinerary, altitude profile chart, Google route map, fixed departures, includes/excludes, useful info and FAQ.",
};

export default function Page() {
  return <ClimbingDetailPage {...tashiLapchaTrek} />;
}

