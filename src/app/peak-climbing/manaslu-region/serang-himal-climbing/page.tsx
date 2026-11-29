import ClimbingDetailPage from "@/components/shared/ClimbingDetailPage";
import { serangHimal } from "@/lib/manaslu-peaks";

export const metadata = {
  title: "Serang Himal Climbing (6,981m) | Nepal Treks",
  description: "Climb Serang Himal (6,981m) on the Nepal-Tibet border. Remote 32-day expedition with full itinerary, altitude chart and Google map.",
};

export default function Page() {
  return <ClimbingDetailPage {...serangHimal} />;
}
