import ClimbingDetailPage from "@/components/shared/ClimbingDetailPage";
import { chuluFarEastManaslu } from "@/lib/manaslu-peaks";

export const metadata = {
  title: "Chulu Far East Peak Climbing (6,029m) | Nepal Treks",
  description: "Summit Chulu Far East (6,029m) — a moderate 6,000m glacier peak on the Annapurna Circuit. 20-day expedition with altitude chart and Google map.",
};

export default function Page() {
  return <ClimbingDetailPage {...chuluFarEastManaslu} />;
}
