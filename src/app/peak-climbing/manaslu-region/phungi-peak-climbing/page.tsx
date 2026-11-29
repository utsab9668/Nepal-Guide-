import ClimbingDetailPage from "@/components/shared/ClimbingDetailPage";
import { phungi } from "@/lib/manaslu-peaks";

export const metadata = {
  title: "Phungi Peak Climbing (6,538m) | Nepal Treks",
  description: "Summit Phungi (6,538m) on the Manaslu Circuit. 24-day expedition with full itinerary, altitude chart and Google map.",
};

export default function Page() {
  return <ClimbingDetailPage {...phungi} />;
}
