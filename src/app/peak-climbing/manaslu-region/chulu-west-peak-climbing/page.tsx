import ClimbingDetailPage from "@/components/shared/ClimbingDetailPage";
import { chuluWestManaslu } from "@/lib/manaslu-peaks";

export const metadata = {
  title: "Chulu West Peak Climbing (6,419m) | Nepal Treks",
  description: "Climb Chulu West (6,419m) — high-altitude glacier climbing on the Annapurna Circuit. 20-day expedition with altitude chart and Google map.",
};

export default function Page() {
  return <ClimbingDetailPage {...chuluWestManaslu} />;
}
