import RegionListingPage from "@/components/shared/RegionListingPage";
import { getPageContent } from "@/lib/page-content";
export const dynamic = "force-dynamic";

export const metadata = {
  title: "Tibet Destinations",
  description: "Journey across the Roof of the World — Lhasa, Mount Kailash, Everest North Base Camp, and the great Tibetan plateau.",
};

const cards = [
  {
    title: "Lhasa",
    href: "/contact-us",
    image: "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=800",
    description: "Tibet's sacred capital — visit the Potala Palace, Jokhang Temple, and Barkhor bazaar at the heart of Tibetan Buddhist civilization.",
    badge: "Must Visit",
    stats: [{ label: "Altitude", value: "3,650m" }, { label: "Best Season", value: "Apr–Oct" }],
  },
  {
    title: "Mount Kailash & Mansarovar",
    href: "/contact-us",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800",
    description: "The most sacred mountain on Earth for four religions. The Kailash Kora (circumambulation) is a profound spiritual journey across high passes.",
    badge: "Sacred Pilgrimage",
    stats: [{ label: "Altitude", value: "5,630m" }, { label: "Best Season", value: "May–Sep" }],
  },
  {
    title: "Everest North Base Camp",
    href: "/contact-us",
    image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800",
    description: "Approach Everest from the Tibetan side — a less-crowded, more dramatic route offering sweeping views of the North Face and surrounding peaks.",
    stats: [{ label: "Altitude", value: "5,200m" }, { label: "Best Season", value: "Apr–Jun, Sep–Oct" }],
  },
  {
    title: "Namtso Lake",
    href: "/contact-us",
    image: "https://images.unsplash.com/photo-1529444433747-6e63fd64b7c5?w=800",
    description: "One of the world's highest saltwater lakes at 4,718m, with brilliant blue waters reflecting the surrounding snow peaks. A place of rare, spiritual beauty.",
    stats: [{ label: "Altitude", value: "4,718m" }],
  },
  {
    title: "Shigatse & Tashilhunpo",
    href: "/contact-us",
    image: "https://images.unsplash.com/photo-1573165706638-5e37e02c8d20?w=800",
    description: "Tibet's second city and home to the magnificent Tashilhunpo Monastery, the seat of the Panchen Lamas since the 17th century.",
    stats: [{ label: "Altitude", value: "3,840m" }],
  },
  {
    title: "Trans-Himalayan Overland",
    href: "/contact-us",
    image: "https://images.unsplash.com/photo-1565073182887-6bcefbe225b1?w=800",
    description: "Drive the legendary Friendship Highway from Lhasa to Kathmandu, crossing high passes and stopping at remote monasteries along the way.",
    badge: "Overland Journey",
    stats: [{ label: "Duration", value: "10–14 Days" }],
  },
];

export default async function TibetDestinationsPage() {
  const cms = await getPageContent("destinations-tibet");
  return (
    <RegionListingPage
      heroImage="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1600"
      heroAlt="Tibetan plateau"
      eyebrow="Destinations"
      heading="Tibet"
      subheading="The Roof of the World — a vast plateau of monasteries, sacred lakes, and the highest mountains on Earth."
      intro="Tibet requires a special permit and must be visited with an authorised guide. We handle all logistics for Tibet travel, from Lhasa city tours to remote kora circuits and Everest North Base Camp expeditions. Tibet visits are frequently combined with Nepal itineraries."
      cards={cards}
      adminHeroImage={cms.heroImage}
      adminGallery={cms.galleryImages} adminHeading={cms.heading} adminSubheading={cms.subheading} adminIntro={cms.intro} adminSections={cms.customSections}
    />
  );
}
