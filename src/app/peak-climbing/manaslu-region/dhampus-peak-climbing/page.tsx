import ClimbingDetailPage from "@/components/shared/ClimbingDetailPage";
import { dhampusPeak } from "@/lib/manaslu-peaks";

export const metadata = {
  title: "Dhampus Peak Climbing (6,012m) | Nepal Treks",
  description: "Climb Dhampus Peak (6,012m) — a hidden gem above Manang on the Annapurna Circuit. 18-day expedition with altitude chart and Google map.",
};

export default function Page() {
  return <ClimbingDetailPage {...dhampusPeak} />;
}
