import ClimbingDetailPage from "@/components/shared/ClimbingDetailPage";
import { yalungRi } from "@/lib/rolwaling-peaks";

export const metadata = {
  title: "Yalung Ri (5,630m) | Nepal Treks",
  description: "Hike Yalung Ri (5,630m) in the remote Rolwaling valley. 16-day expedition with altitude chart and Google map.",
};

export default function Page() {
  return <ClimbingDetailPage {...yalungRi} />;
}
