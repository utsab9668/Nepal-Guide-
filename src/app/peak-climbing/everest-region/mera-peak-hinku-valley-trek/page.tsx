import ClimbingDetailPage from "@/components/shared/ClimbingDetailPage";
import { meraHinkuValley } from "@/lib/everest-peaks";

export const metadata = {
  title: "Mera Peak Hinku Valley Trek | Nepal Treks",
  description:
    "The classic Hinku valley route to Mera Peak (6,476m) on an 18-day expedition. Full itinerary, fixed departures, route map, FAQ and altitude chart.",
};

export default function MeraHinkuValleyPage() {
  return <ClimbingDetailPage {...meraHinkuValley} />;
}
