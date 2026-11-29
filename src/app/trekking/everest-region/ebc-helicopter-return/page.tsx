import ClimbingDetailPage from "@/components/shared/ClimbingDetailPage";
import { ebcHelicopterReturn } from "@/lib/everest-treks";

export const metadata = {
  title: "Everest Base Camp with Helicopter Return | Nepal Treks",
  description:
    "Trek to Everest Base Camp and Kala Patthar, then fly back to Kathmandu by helicopter — the premium 12-day EBC experience. Altitude chart and Google map included.",
};

export default function EbcHelicopterReturnPage() {
  return <ClimbingDetailPage {...ebcHelicopterReturn} />;
}
