import ClimbingDetailPage from "@/components/shared/ClimbingDetailPage";
import { chuluEast } from "@/lib/annapurna-peaks";

export const metadata = {
  title: "Chulu East Peak Climbing (6,584m) | Nepal Treks",
  description:
    "Summit Chulu East (6,584m) on the Annapurna Circuit — glacier, exposed ridge and 6,500m+ panorama. 21-day expedition with full itinerary, altitude chart and Google map.",
};

export default function ChuluEastPage() {
  return <ClimbingDetailPage {...chuluEast} />;
}
