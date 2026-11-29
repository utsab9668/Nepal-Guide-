import RegionListingPage from "@/components/shared/RegionListingPage";
import { getPageContent } from "@/lib/page-content";
export const dynamic = "force-dynamic";

export const metadata = {
  title: "Manaslu Region — Destinations",
  description: "Trek in the shadow of the world's eighth highest peak — the Manaslu Circuit, Tsum Valley, and the remote western reaches of Nepal's Himalaya.",
};

const cards = [
  {
    title: "Manaslu Circuit",
    href: "/destinations/manaslu-region/manaslu-circuit",
    image: "https://images.unsplash.com/photo-1529444433747-6e63fd64b7c5?w=800",
    badge: "Best Circuit",
    description: "A complete circumnavigation of Manaslu (8,163m) crossing the Larkya La pass at 5,160m. Nepal's finest restricted circuit trek, far less crowded than Annapurna.",
    stats: [{ label: "Duration", value: "14–18 Days" }, { label: "Max Pass", value: "5,160m" }],
  },
  {
    title: "Larkya La Pass",
    href: "/destinations/manaslu-region/larkya-la-pass",
    image: "https://images.unsplash.com/photo-1575728252059-db39e3f98f27?w=800",
    badge: "High Pass",
    description: "The dramatic 5,160m crossing at the heart of the Manaslu Circuit — a long, exposed glacier crossing with magnificent views of Himlung and Manaslu.",
    stats: [{ label: "Altitude", value: "5,160m" }],
  },
  {
    title: "Tsum Valley",
    href: "/destinations/manaslu-region/tsum-valley",
    image: "https://images.unsplash.com/photo-1573165706638-5e37e02c8d20?w=800",
    badge: "Hidden Valley",
    description: "A sacred Tibetan Buddhist valley tucked against the Tibet border, known as the 'hidden valley of happiness'. Ancient gompas, chortens, and virtually no tourists.",
    stats: [{ label: "Duration", value: "16–20 Days" }],
  },
  {
    title: "Manaslu Base Camp",
    href: "/destinations/manaslu-region/manaslu-base-camp",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800",
    description: "Trek to the base of the world's eighth highest mountain at 4,800m — a remote and rarely visited destination for serious trekking adventurers.",
    stats: [{ label: "Altitude", value: "4,800m" }],
  },
  {
    title: "Nubri Valley",
    href: "/destinations/manaslu-region/tsum-valley",
    image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800",
    description: "Part of the Manaslu Conservation Area, Nubri is a Tibetan-influenced valley with ancient monasteries and dramatic gorge scenery on the route to Tibet.",
    stats: [{ label: "Duration", value: "10–14 Days" }],
  },
  {
    title: "Ganesh Himal",
    href: "/contact-us",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800",
    description: "The lesser-known range east of Manaslu, offering spectacular views and remote trekking through Gurung and Nubri villages with almost no other trekkers.",
    stats: [{ label: "Best Season", value: "Oct–Nov, Mar–May" }],
  },
];

export default async function ManasluRegionDestinationPage() {
  const cms = await getPageContent("destinations-manaslu");
  return (
    <RegionListingPage
      heroImage="https://images.unsplash.com/photo-1529444433747-6e63fd64b7c5?w=1600"
      heroAlt="Manaslu region Nepal"
      eyebrow="Destinations"
      heading="Manaslu Region"
      subheading="Nepal's last great wilderness circuit — in the shadow of the world's eighth highest peak, where the mountains meet Tibet."
      intro="The Manaslu Conservation Area requires a restricted area permit, which keeps visitor numbers low and the experience genuinely remote. The landscape transitions from lush subtropical forest in the south to stark Tibetan plateau scenery in the north — a complete Himalayan journey."
      cards={cards}
      adminHeroImage={cms.heroImage}
      adminGallery={cms.galleryImages} adminHeading={cms.heading} adminSubheading={cms.subheading} adminIntro={cms.intro} adminSections={cms.customSections}
    />
  );
}
