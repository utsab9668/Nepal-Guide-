import ClimbingDetailPage from "@/components/shared/ClimbingDetailPage";
import { pisangPeakManaslu } from "@/lib/manaslu-peaks";

export const metadata = {
  title: "Pisang Peak Climbing (6,091m) | Nepal Treks",
  description: "Climb Pisang Peak (6,091m) — Nepal's most accessible 6,000m peak on the Annapurna Circuit. 18-day expedition with altitude chart and Google map.",
};

export default function Page() {
  return <ClimbingDetailPage {...pisangPeakManaslu} />;
}
