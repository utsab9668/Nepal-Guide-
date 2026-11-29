import ClimbingDetailPage from "@/components/shared/ClimbingDetailPage";
import { ebcHelicopterReturn11 } from "@/lib/everest-treks";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Everest Base Camp Trek with Helicopter Return — 11 Days | Nepal Treks",
  description:
    "11-day Everest Base Camp Trek with helicopter return from Gorakshep to Kathmandu. Stand at EBC (5,364m), watch the Kala Patthar (5,545m) sunrise, then fly back over the Khumbu Glacier. Full itinerary, altitude chart and Google map.",
  openGraph: {
    title: "Everest Base Camp Trek with Helicopter Return — 11 Days",
    description:
      "Trek to EBC and Kala Patthar, then fly back to Kathmandu by helicopter with aerial views of the Khumbu Glacier and Himalayan peaks.",
    images: [
      "https://images.unsplash.com/photo-1486870591958-9b9d0d1dda99?w=1200&q=80",
    ],
  },
  alternates: {
    canonical: "/trekking/everest-region/everest-base-camp-helicopter-return",
  },
};

export default function EbcHelicopterReturn11Page() {
  return <ClimbingDetailPage {...ebcHelicopterReturn11} />;
}
