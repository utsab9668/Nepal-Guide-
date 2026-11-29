import ClimbingDetailPage from "@/components/shared/ClimbingDetailPage";
import { yalaPeak } from "@/lib/langtang-peaks";

export const metadata = {
  title: "Yala Peak Climbing (5,520m) | Nepal Treks",
  description: "Climb Yala Peak, the most accessible trekking peak in Langtang. 10-day expedition with altitude chart and Google map.",
};

export default function Page() {
  return <ClimbingDetailPage {...yalaPeak} />;
}
