import ClimbingDetailPage from "@/components/shared/ClimbingDetailPage";
import { ramdungGo } from "@/lib/rolwaling-peaks";

export const metadata = {
  title: "Ramdung Go Climbing (5,925m) | Nepal Treks",
  description: "Summit Ramdung Go (5,925m) in the remote Rolwaling valley. 18-day expedition with altitude chart and Google map.",
};

export default function Page() {
  return <ClimbingDetailPage {...ramdungGo} />;
}
