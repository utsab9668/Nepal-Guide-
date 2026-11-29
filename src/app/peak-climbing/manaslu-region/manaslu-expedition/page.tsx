import ClimbingDetailPage from "@/components/shared/ClimbingDetailPage";
import { manaslu } from "@/lib/manaslu-peaks";

export const metadata = {
  title: "Manaslu Expedition (8,163m) | Nepal Treks",
  description: "Climb Manaslu — world's 8th highest mountain. 58-day full expedition with oxygen, Sherpa team, altitude chart and Google map.",
};

export default function Page() {
  return <ClimbingDetailPage {...manaslu} />;
}
