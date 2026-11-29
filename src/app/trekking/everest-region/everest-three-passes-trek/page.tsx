import ClimbingDetailPage from "@/components/shared/ClimbingDetailPage";
import { threePasses20 } from "@/lib/everest-treks";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Everest Three Passes Trek — 20 Days | Nepal Treks",
  description:
    "Complete 20-day Everest Three Passes Trek crossing Kongma La (5,535m), Cho La (5,420m) and Renjo La (5,360m). Includes EBC, Kala Patthar, Gokyo Lakes, Gokyo Ri and Thame Village. Full itinerary, altitude chart and Google map.",
  openGraph: {
    title: "Everest Three Passes Trek — 20 Days",
    description: "The ultimate Khumbu loop — crossing all three high passes plus Everest Base Camp, Gokyo Lakes and Thame Village.",
    images: ["https://images.unsplash.com/photo-1486870591958-9b9d0d1dda99?w=1200&q=80"],
  },
  alternates: {
    canonical: "/trekking/everest-region/everest-three-passes-trek",
  },
};

export default function EverestThreePassesTrekPage() {
  return <ClimbingDetailPage {...threePasses20} />;
}
