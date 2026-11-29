import ClimbingDetailPage from "@/components/shared/ClimbingDetailPage";
import { chuluFarWest } from "@/lib/annapurna-peaks";

export const metadata = {
  title: "Chulu Far West Peak Climbing (6,419m) | Nepal Treks",
  description:
    "Summit Chulu Far West (6,419m) with Annapurna Circuit and Thorung La. Moderate glacier climbing to 6,400m — 20-day expedition with altitude chart and Google map.",
};

export default function ChuluFarWestPage() {
  return <ClimbingDetailPage {...chuluFarWest} />;
}
