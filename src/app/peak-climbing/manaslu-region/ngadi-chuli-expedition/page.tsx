import ClimbingDetailPage from "@/components/shared/ClimbingDetailPage";
import { ngadiChuli } from "@/lib/manaslu-peaks";

export const metadata = {
  title: "Ngadi Chuli Expedition (7,871m) | Nepal Treks",
  description: "Expert 48-day Ngadi Chuli (Peak 29) expedition in the Manaslu region. Full itinerary, altitude chart and Google map.",
};

export default function Page() {
  return <ClimbingDetailPage {...ngadiChuli} />;
}
