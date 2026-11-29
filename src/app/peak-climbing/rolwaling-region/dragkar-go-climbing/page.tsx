import ClimbingDetailPage from "@/components/shared/ClimbingDetailPage";
import { dragkarGo } from "@/lib/rolwaling-peaks";

export const metadata = {
  title: "Dragkar Go Climbing (6,793m) | Nepal Treks",
  description: "Climb Dragkar Go — highest peak in Rolwaling at 6,793m. 28-day expedition with altitude chart and Google map.",
};

export default function Page() {
  return <ClimbingDetailPage {...dragkarGo} />;
}
