import RegionListingPage from "@/components/shared/RegionListingPage";
import { getPageContent } from "@/lib/page-content";

export const dynamic = "force-dynamic";
export const metadata = {
  title: "Everest Region — Destinations",
  description: "Explore the Everest region of Nepal — Namche Bazaar, Tengboche, Gokyo, Khumjung, and the trails that lead to the top of the world.",
};

const cards = [
  {
    title: "Namche Bazaar",
    href: "/destinations/everest-region/namche-bazaar",
    image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800",
    badge: "Gateway",
    description: "The bustling Sherpa capital at 3,440m — the last major town before the high Himalaya. Saturday market, museums, stunning Everest views.",
    stats: [{ label: "Altitude", value: "3,440m" }],
  },
  {
    title: "Tengboche Monastery",
    href: "/destinations/everest-region/tengboche-monastery",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800",
    description: "The most famous monastery in the Khumbu, sitting at 3,867m with a dramatic backdrop of Ama Dablam and Everest. Home to the Mani Rimdu festival.",
    stats: [{ label: "Altitude", value: "3,867m" }],
  },
  {
    title: "Everest Base Camp",
    href: "/destinations/everest-region/everest-base-camp",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800",
    badge: "Iconic",
    description: "The legendary base camp at 5,364m — a sea of expedition tents beneath the Khumbu Icefall. The most famous destination in Himalayan trekking.",
    stats: [{ label: "Altitude", value: "5,364m" }, { label: "Trek", value: "14 Days" }],
  },
  {
    title: "Kala Patthar",
    href: "/destinations/everest-region/kala-patthar",
    image: "https://images.unsplash.com/photo-1575728252059-db39e3f98f27?w=800",
    badge: "Best Viewpoint",
    description: "The classic sunrise viewpoint at 5,644m — the highest point most trekkers reach, offering a jaw-dropping panorama of Everest's south face.",
    stats: [{ label: "Altitude", value: "5,644m" }],
  },
  {
    title: "Gokyo Lakes",
    href: "/destinations/everest-region/gokyo-lakes",
    image: "https://images.unsplash.com/photo-1529444433747-6e63fd64b7c5?w=800",
    description: "A string of brilliant turquoise glacial lakes at 4,700–5,000m, with Gokyo Ri offering arguably better Everest views than Kala Patthar.",
    stats: [{ label: "Altitude", value: "4,750m" }],
  },
  {
    title: "Khumjung Village",
    href: "/destinations/everest-region/khumjung-village",
    image: "https://images.unsplash.com/photo-1573165706638-5e37e02c8d20?w=800",
    description: "An authentic Sherpa village above Namche, home to the Hillary School and a yeti scalp. Superb views of Khumbila, the sacred Sherpa peak.",
    stats: [{ label: "Altitude", value: "3,790m" }],
  },
];

export default async function EverestRegionDestinationPage() {
  const cms = await getPageContent("destinations-everest");
  return (
    <RegionListingPage
      heroImage="https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=1600"
      heroAlt="Everest region Nepal"
      eyebrow="Destinations"
      heading="Everest Region"
      subheading="The world's most iconic trekking region — from the Sherpa heartland of Namche to the foot of the highest mountain on Earth."
      intro="The Khumbu, home to the Sherpa people and eight of Nepal's highest peaks, is Nepal's most visited trekking region for good reason. Every trail here walks in the shadow of giants — Everest, Lhotse, Makalu, Cho Oyu — and the Sherpa culture and hospitality are unlike anywhere else on Earth."
      cards={cards}
      adminHeroImage={cms.heroImage}
      adminGallery={cms.galleryImages} adminHeading={cms.heading} adminSubheading={cms.subheading} adminIntro={cms.intro} adminSections={cms.customSections}
    />
  );
}
