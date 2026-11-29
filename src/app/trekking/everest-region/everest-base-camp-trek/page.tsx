import ClimbingDetailPage from "@/components/shared/ClimbingDetailPage";
import { ebcTrek14 } from "@/lib/everest-treks";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Everest Base Camp Trek — 14 Days | Nepal Treks",
  description:
    "Complete 14-day Everest Base Camp Trek from Lukla to Gorakshep. Stand at EBC (5,364m) and watch the sunrise from Kala Patthar (5,545m). Full day-by-day itinerary, altitude chart, Google map, departures and FAQ.",
  openGraph: {
    title: "Everest Base Camp Trek — 14 Days",
    description: "14 days through the Sherpa heartland to the foot of the world's highest mountain. Full itinerary, altitude chart and Google map.",
    images: ["https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=1200&q=80"],
  },
  alternates: {
    canonical: "/trekking/everest-region/everest-base-camp-trek",
  },
};

export default function EverestBaseCampTrekPage() {
  return <ClimbingDetailPage {...ebcTrek14} />;
}
