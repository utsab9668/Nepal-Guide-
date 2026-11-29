import ClimbingDetailPage from "@/components/shared/ClimbingDetailPage";
import { gokyoLakesTrek } from "@/lib/everest-treks";

export const metadata = {
  title: "Gokyo Lakes Trek | Nepal Treks",
  description:
    "Turquoise glacial lakes and four 8,000m peaks from Gokyo Ri — a 12-day scenic alternative to EBC. Full itinerary, altitude chart, Google map, departures and FAQ.",
};

export default function GokyoLakesTrekPage() {
  return <ClimbingDetailPage {...gokyoLakesTrek} />;
}
