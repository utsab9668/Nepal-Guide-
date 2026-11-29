import ClimbingDetailPage from "@/components/shared/ClimbingDetailPage";
import { pisangPeak } from "@/lib/annapurna-peaks";

export const metadata = {
  title: "Pisang Peak Climbing (6,091m) | Nepal Treks",
  description:
    "Climb Pisang Peak (6,091m) — Nepal's most accessible 6,000m peak on the Annapurna Circuit. 18-day expedition with full itinerary, altitude chart and Google map.",
};

export default function PisangPeakPage() {
  return <ClimbingDetailPage {...pisangPeak} />;
}
