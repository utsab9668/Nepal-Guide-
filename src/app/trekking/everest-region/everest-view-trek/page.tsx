import ClimbingDetailPage from "@/components/shared/ClimbingDetailPage";
import { everestViewTrek5 } from "@/lib/everest-treks";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Everest View Trek — 5 Days | Nepal Treks",
  description:
    "The most accessible Everest panorama on Earth in just 5 days — fly to Lukla, trek to Namche Bazaar, hike to the Hotel Everest View (3,880m) and explore authentic Sherpa villages. No experience needed.",
  openGraph: {
    title: "Everest View Trek — 5 Days",
    description:
      "5 days to Hotel Everest View (3,880m) — Namche Bazaar, Sherpa villages and a panorama of Everest, Lhotse and Ama Dablam. Perfect for first-timers.",
    images: [
      "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=1200&q=80",
    ],
  },
  alternates: {
    canonical: "/trekking/everest-region/everest-view-trek",
  },
};

export default function EverestViewTrek5Page() {
  return <ClimbingDetailPage {...everestViewTrek5} />;
}
