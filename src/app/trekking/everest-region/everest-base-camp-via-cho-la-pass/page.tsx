import ClimbingDetailPage from "@/components/shared/ClimbingDetailPage";
import { ebcViaChoLa18 } from "@/lib/everest-treks";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Everest Base Camp via Cho La Pass — 18 Days | Nepal Treks",
  description:
    "18-day Everest Base Camp via Cho La Pass trek — EBC, Kala Patthar, Cho La glacier crossing, Gokyo Lakes and Gokyo Ri in one complete Khumbu circuit. Full itinerary, altitude chart and Google map.",
  openGraph: {
    title: "Everest Base Camp via Cho La Pass — 18 Days",
    description: "EBC and Kala Patthar first, then cross the Cho La glacier to the Gokyo Lakes — the best Khumbu combo route.",
    images: ["https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1200&q=80"],
  },
  alternates: {
    canonical: "/trekking/everest-region/everest-base-camp-via-cho-la-pass",
  },
};

export default function EbcViaChoLaPassPage() {
  return <ClimbingDetailPage {...ebcViaChoLa18} />;
}
