import ClimbingDetailPage from "@/components/shared/ClimbingDetailPage";
import { singuChuli } from "@/lib/annapurna-peaks";

export const metadata = {
  title: "Singu Chuli (Fluted Peak) Climbing (6,501m) | Nepal Treks",
  description:
    "Climb Singu Chuli — the most technical peak in the Annapurna Sanctuary. Steep ice ridges, 6,501m summit and an 8,000m panorama. 19-day expedition with altitude chart and map.",
};

export default function SinguChuliPage() {
  return <ClimbingDetailPage {...singuChuli} />;
}
