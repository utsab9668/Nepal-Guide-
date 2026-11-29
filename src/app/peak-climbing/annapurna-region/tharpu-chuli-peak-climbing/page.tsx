import ClimbingDetailPage from "@/components/shared/ClimbingDetailPage";
import { tharpuChuli } from "@/lib/annapurna-peaks";

export const metadata = {
  title: "Tharpu Chuli (Tent Peak) Climbing (5,663m) | Nepal Treks",
  description:
    "Climb Tharpu Chuli inside the Annapurna Sanctuary — the ideal first technical Himalayan peak. 17-day trip with Annapurna Base Camp, altitude chart and Google map.",
};

export default function TharpuChuliPage() {
  return <ClimbingDetailPage {...tharpuChuli} />;
}
