import ClimbingDetailPage from "@/components/shared/ClimbingDetailPage";
import { ebcClassic } from "@/lib/everest-treks";

export const metadata = {
  title: "Everest Base Camp Trek | Nepal Treks",
  description:
    "The world's most celebrated trek — 14 days to Everest Base Camp (5,364m) and Kala Patthar (5,545m). Full itinerary, altitude chart, Google map, departures and FAQ.",
};

export default function EBCClassicPage() {
  return <ClimbingDetailPage {...ebcClassic} />;
}
