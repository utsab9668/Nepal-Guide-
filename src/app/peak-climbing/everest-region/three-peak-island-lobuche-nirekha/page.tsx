import ClimbingDetailPage from "@/components/shared/ClimbingDetailPage";
import { threePeak } from "@/lib/everest-peaks";

export const metadata = {
  title: "Three Peak Climbing: Island, Lobuche & Nirekha | Nepal Treks",
  description:
    "Summit Island Peak, Lobuche East and Nirekha Peak on one 25-day Everest region expedition. Full itinerary, fixed departures, route map and altitude chart.",
};

export default function ThreePeakPage() {
  return <ClimbingDetailPage {...threePeak} />;
}
