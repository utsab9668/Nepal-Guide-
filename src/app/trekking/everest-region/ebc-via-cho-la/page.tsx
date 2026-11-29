import ClimbingDetailPage from "@/components/shared/ClimbingDetailPage";
import { ebcViaCho } from "@/lib/everest-treks";

export const metadata = {
  title: "EBC via Cho La | Nepal Treks",
  description:
    "Gokyo Lakes, Cho La pass, Everest Base Camp and Kala Patthar in one 16-day Khumbu traverse. Full itinerary, altitude chart, Google map, departures and FAQ.",
};

export default function EBCViaChoLaPage() {
  return <ClimbingDetailPage {...ebcViaCho} />;
}
