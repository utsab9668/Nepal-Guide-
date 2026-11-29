import ClimbingDetailPage from "@/components/shared/ClimbingDetailPage";
import { pachermo } from "@/lib/rolwaling-peaks";

export const metadata = {
  title: "Pachermo Peak Climbing (6,273m) | Nepal Treks",
  description: "Climb Pachermo — most popular Rolwaling peak. 20-day expedition in a wild valley with altitude chart and Google map.",
};

export default function Page() {
  return <ClimbingDetailPage {...pachermo} />;
}
