import ClimbingDetailPage from "@/components/shared/ClimbingDetailPage";
import { threePassesTrek } from "@/lib/everest-treks";

export const metadata = {
  title: "Everest Three Passes Trek | Nepal Treks",
  description:
    "The ultimate 18-day Khumbu loop — Renjo La, Cho La, Kongma La, Gokyo, EBC and Kala Patthar. Full itinerary, altitude chart, Google map, departures and FAQ.",
};

export default function ThreePassesTrekPage() {
  return <ClimbingDetailPage {...threePassesTrek} />;
}
