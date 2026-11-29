import ClimbingDetailPage from "@/components/shared/ClimbingDetailPage";
import { mardiHimal } from "@/lib/annapurna-peaks";

export const metadata = {
  title: "Mardi Himal Peak Climbing (5,587m) | Nepal Treks",
  description:
    "Climb Mardi Himal (5,587m) for the most intimate Machapuchare and Annapurna Sanctuary views in Nepal. 15-day guided expedition with full itinerary, altitude chart and Google map.",
};

export default function MardiHimalPage() {
  return <ClimbingDetailPage {...mardiHimal} />;
}
