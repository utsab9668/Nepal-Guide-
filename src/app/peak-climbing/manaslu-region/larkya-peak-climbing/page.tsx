import ClimbingDetailPage from "@/components/shared/ClimbingDetailPage";
import { larkyaPeak } from "@/lib/manaslu-peaks";

export const metadata = {
  title: "Larkya Peak Climbing (5,350m) | Nepal Treks",
  description: "Climb Larkya Peak (5,350m) above the famous Larkya La on the Manaslu Circuit. 17-day expedition with altitude chart and Google map.",
};

export default function Page() {
  return <ClimbingDetailPage {...larkyaPeak} />;
}
