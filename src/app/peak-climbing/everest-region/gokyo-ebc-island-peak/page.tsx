import ClimbingDetailPage from "@/components/shared/ClimbingDetailPage";
import { gokyoEbcIsland } from "@/lib/everest-peaks";

export const metadata = {
  title: "Gokyo to Everest Base Camp with Island Peak | Nepal Treks",
  description:
    "Combine the Gokyo lakes, Cho La pass, Everest Base Camp and a summit of Island Peak on a 20-day Khumbu loop. Full itinerary, fixed departures and altitude chart.",
};

export default function GokyoEbcIslandPage() {
  return <ClimbingDetailPage {...gokyoEbcIsland} />;
}
