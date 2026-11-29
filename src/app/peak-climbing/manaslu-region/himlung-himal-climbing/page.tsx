import ClimbingDetailPage from "@/components/shared/ClimbingDetailPage";
import { himlungHimal } from "@/lib/manaslu-peaks";

export const metadata = {
  title: "Himlung Himal Climbing (7,126m) | Nepal Treks",
  description: "Climb Himlung Himal (7,126m) via the remote Nar-Phu valley. 28-day expedition with full itinerary, altitude chart and Google map.",
};

export default function Page() {
  return <ClimbingDetailPage {...himlungHimal} />;
}
