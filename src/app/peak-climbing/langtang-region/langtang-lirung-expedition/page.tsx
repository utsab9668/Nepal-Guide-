import ClimbingDetailPage from "@/components/shared/ClimbingDetailPage";
import { langtangLirung } from "@/lib/langtang-peaks";

export const metadata = {
  title: "Langtang Lirung Expedition (7,246m) | Nepal Treks",
  description: "Expedition to Langtang Lirung (7,246m) — the highest peak in the Langtang Himalaya. Full itinerary, altitude chart and Google map.",
};

export default function Page() {
  return <ClimbingDetailPage {...langtangLirung} />;
}
