import ClimbingDetailPage from "@/components/shared/ClimbingDetailPage";
import { nayaKanga } from "@/lib/langtang-peaks";

export const metadata = {
  title: "Naya Kanga Climbing (5,844m) | Nepal Treks",
  description: "Summit Naya Kanga (Ganja La Chuli) — the most technical peak in Langtang. 14-day expedition with altitude chart and Google map.",
};

export default function Page() {
  return <ClimbingDetailPage {...nayaKanga} />;
}
