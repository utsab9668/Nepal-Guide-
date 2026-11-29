import ClimbingDetailPage from "@/components/shared/ClimbingDetailPage";
import { tsergoRi } from "@/lib/langtang-peaks";

export const metadata = {
  title: "Tsergo Ri (4,984m) | Nepal Treks",
  description: "Hike to Tsergo Ri — a 360° Langtang viewpoint at 4,984m. 9-day trip with altitude chart and Google map.",
};

export default function Page() {
  return <ClimbingDetailPage {...tsergoRi} />;
}
