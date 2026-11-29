import ClimbingDetailPage from "@/components/shared/ClimbingDetailPage";
import { tashiLapcha } from "@/lib/rolwaling-peaks";

export const metadata = {
  title: "Tashi Lapcha Pass (5,755m) | Nepal Treks",
  description: "Cross the legendary Tashi Lapcha pass linking Rolwaling to the Khumbu. 22-day traverse with altitude chart and Google map.",
};

export default function Page() {
  return <ClimbingDetailPage {...tashiLapcha} />;
}
