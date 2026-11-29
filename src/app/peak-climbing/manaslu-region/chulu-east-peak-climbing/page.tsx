import ClimbingDetailPage from "@/components/shared/ClimbingDetailPage";
import { chuluEastManaslu } from "@/lib/manaslu-peaks";

export const metadata = {
  title: "Chulu East Peak Climbing (6,584m) | Nepal Treks",
  description: "Summit Chulu East (6,584m) — one of the highest trekking peaks in the Himalaya. 21-day Annapurna Circuit expedition with altitude chart and Google map.",
};

export default function Page() {
  return <ClimbingDetailPage {...chuluEastManaslu} />;
}
