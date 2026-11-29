import RegionListingPage from "@/components/shared/RegionListingPage";
import { getPageContent } from "@/lib/page-content";
export const dynamic = "force-dynamic";

export const metadata = {
  title: "Langtang Region — Destinations",
  description: "The Valley of Glaciers — Langtang, Gosainkund, Helambu, and the Tamang Heritage Trail, just north of Kathmandu.",
};

const cards = [
  {
    title: "Langtang Valley",
    href: "/destinations/langtang-region/langtang-valley",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800",
    badge: "Valley of Glaciers",
    description: "A spectacular glaciated valley just 3 hours from Kathmandu, flanked by Langtang Lirung (7,246m) and the Jugal Himal. Rich in Tamang and Tibetan culture.",
    stats: [{ label: "Max Altitude", value: "5,000m+" }, { label: "Trek", value: "7–10 Days" }],
  },
  {
    title: "Kyanjin Gompa",
    href: "/destinations/langtang-region/kyanjin-gompa",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800",
    badge: "Cultural Heart",
    description: "The ancient monastery at the head of the Langtang Valley at 3,870m — the spiritual centre of the valley and base for high-altitude day hikes.",
    stats: [{ label: "Altitude", value: "3,870m" }],
  },
  {
    title: "Gosainkund Lakes",
    href: "/destinations/langtang-region/gosainkund-lakes",
    image: "https://images.unsplash.com/photo-1575728252059-db39e3f98f27?w=800",
    description: "Sacred alpine lakes at 4,380m, revered by both Hindus and Buddhists. The Janai Purnima festival draws thousands of pilgrims each August.",
    stats: [{ label: "Altitude", value: "4,380m" }],
  },
  {
    title: "Helambu",
    href: "/destinations/langtang-region/helambu",
    image: "https://images.unsplash.com/photo-1529444433747-6e63fd64b7c5?w=800",
    description: "A beautiful lower region of the Langtang area, known for its Sherpa communities, apple orchards, and easy access from Kathmandu. Great for shorter treks.",
    stats: [{ label: "Altitude", value: "2,000–3,500m" }, { label: "Trek", value: "5–8 Days" }],
  },
  {
    title: "Tamang Heritage Trail",
    href: "/destinations/langtang-region/tamang-heritage-trail",
    image: "https://images.unsplash.com/photo-1573165706638-5e37e02c8d20?w=800",
    badge: "Cultural Trek",
    description: "A community-based trail through authentic Tamang villages, home-stays, and monastery gompas — one of Nepal's most culturally immersive short treks.",
    stats: [{ label: "Duration", value: "6–8 Days" }, { label: "Difficulty", value: "Moderate" }],
  },
  {
    title: "Tsergo Ri",
    href: "/destinations/langtang-region/tsergo-ri",
    image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800",
    badge: "Viewpoint",
    description: "The classic high viewpoint above the Langtang Valley at 4,984m, offering a sweeping panorama of Langtang Lirung and the Tibetan border peaks.",
    stats: [{ label: "Altitude", value: "4,984m" }],
  },
];

export default async function LangtangRegionDestinationPage() {
  const cms = await getPageContent("destinations-langtang");
  return (
    <RegionListingPage
      heroImage="https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1600"
      heroAlt="Langtang region Nepal"
      eyebrow="Destinations"
      heading="Langtang Region"
      subheading="The closest Himalayan wilderness to Kathmandu — glaciers, sacred lakes, and Tamang culture just a day's drive from the capital."
      intro="Langtang was devastated by the 2015 earthquake but has been rebuilt by the resilient local communities. Trekking here directly supports the region's recovery. The scenery is spectacular and the trails are far less crowded than Everest or Annapurna."
      cards={cards}
      adminHeroImage={cms.heroImage}
      adminGallery={cms.galleryImages} adminHeading={cms.heading} adminSubheading={cms.subheading} adminIntro={cms.intro} adminSections={cms.customSections}
    />
  );
}
