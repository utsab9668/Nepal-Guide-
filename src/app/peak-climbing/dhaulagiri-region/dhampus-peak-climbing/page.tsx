import ClimbingDetailPage from "@/components/shared/ClimbingDetailPage";
import { dhampusPeakDhaulagiri } from "@/lib/dhaulagiri-peaks";

export const metadata = {
  title: "Dhampus Peak Climbing (6,012m) — Dhaulagiri Region | Nepal Treks",
  description:
    "Climb Dhampus Peak (6,012m) in the remote Myagdi district of the Dhaulagiri range. 19-day expedition in the shadow of Dhaulagiri I. Full itinerary, altitude chart and Google map.",
};

export default function DhampusPeakDhaulagiriPage() {
  return <ClimbingDetailPage {...dhampusPeakDhaulagiri} />;
}
