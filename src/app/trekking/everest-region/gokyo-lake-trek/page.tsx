import ClimbingDetailPage from "@/components/shared/ClimbingDetailPage";
import { gokyoLake14 } from "@/lib/everest-treks";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Gokyo Lake Trek — 14 Days | Nepal Treks",
  description:
    "14-day Gokyo Lake Trek in the Khumbu — six turquoise glacial lakes and Gokyo Ri (5,357m) with four 8,000m peaks visible at once. Full day-by-day itinerary, altitude chart, Google map, departures and FAQ.",
  openGraph: {
    title: "Gokyo Lake Trek — 14 Days",
    description: "Six turquoise glacial lakes and a four-8,000m-peak panorama from Gokyo Ri. The scenic alternative to the EBC route.",
    images: ["https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1200&q=80"],
  },
  alternates: {
    canonical: "/trekking/everest-region/gokyo-lake-trek",
  },
};

export default function GokyoLakeTrekPage() {
  return <ClimbingDetailPage {...gokyoLake14} />;
}
