import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ClimbingDetailClient, {
  type ClimbingDetailProps,
} from "./ClimbingDetailClient";

export type {
  AltitudePoint,
  ClimbingDetailProps,
  Departure,
  FAQ,
  ItineraryDay,
} from "./ClimbingDetailClient";

export default function ClimbingDetailPage(props: ClimbingDetailProps) {
  return (
    <>
      <Navbar />
      <ClimbingDetailClient {...props} />
      <Footer />
    </>
  );
}
