import ClimbingDetailPage from "@/components/shared/ClimbingDetailPage";
import { chuluFarEast } from "@/lib/annapurna-peaks";

export const metadata = {
  title: "Chulu Far East Peak Climbing (6,029m) | Nepal Treks",
  description:
    "Summit Chulu Far East (6,029m) on the Annapurna Circuit — a moderate glacier peak and great 6,000m introduction. 20-day expedition with full itinerary, altitude chart and Google map.",
};

export default function ChuluFarEastPage() {
  return <ClimbingDetailPage {...chuluFarEast} />;
}
