import ClimbingDetailPage from "@/components/shared/ClimbingDetailPage";
import { gangchempo } from "@/lib/langtang-peaks";

export const metadata = {
  title: "Gangchempo (Fluted Peak) Climbing (6,387m) | Nepal Treks",
  description: "Climb Gangchempo — the most challenging peak in Langtang with ice flutes at 6,387m. Full itinerary, altitude chart and Google map.",
};

export default function Page() {
  return <ClimbingDetailPage {...gangchempo} />;
}
