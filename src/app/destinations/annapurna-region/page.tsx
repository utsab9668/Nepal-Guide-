import RegionListingPage from "@/components/shared/RegionListingPage";
import { getPageContent } from "@/lib/page-content";
export const dynamic = "force-dynamic";

export const metadata = {
  title: "Annapurna Region — Destinations",
  description: "Discover the Annapurna region — Pokhara, Ghorepani, Poon Hill, the Annapurna Sanctuary, Mustang, and the world-famous Annapurna Circuit.",
};

const cards = [
  {
    title: "Pokhara",
    href: "/destinations/annapurna-region/pokhara",
    image: "https://images.unsplash.com/photo-1565073182887-6bcefbe225b1?w=800",
    badge: "Base City",
    description: "Nepal's most beautiful city — a lakeside haven with direct views of Annapurna, Machhapuchhre, and Dhaulagiri. The gateway to all Annapurna treks.",
    stats: [{ label: "Altitude", value: "822m" }],
  },
  {
    title: "Poon Hill",
    href: "/destinations/annapurna-region/poon-hill",
    image: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800",
    badge: "Best Sunrise",
    description: "Nepal's most popular sunrise viewpoint at 3,210m — a 360° panorama of Dhaulagiri, Annapurna South, Hiunchuli, and Machhapuchhre at dawn.",
    stats: [{ label: "Altitude", value: "3,210m" }, { label: "Trek", value: "5 Days" }],
  },
  {
    title: "Annapurna Base Camp",
    href: "/destinations/annapurna-region/annapurna-base-camp",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800",
    badge: "Classic Trek",
    description: "Trek into the Annapurna Sanctuary — a glacial amphitheatre surrounded by 7,000m+ peaks. One of Nepal's most dramatic high-altitude destinations.",
    stats: [{ label: "Altitude", value: "4,130m" }, { label: "Trek", value: "13 Days" }],
  },
  {
    title: "Manang Valley",
    href: "/destinations/annapurna-region/manang-valley",
    image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800",
    description: "A high-altitude Tibetan-influenced village on the Annapurna Circuit at 3,519m. The traditional acclimatisation stop before Thorung La pass.",
    stats: [{ label: "Altitude", value: "3,519m" }],
  },
  {
    title: "Mustang",
    href: "/destinations/annapurna-region/mustang",
    image: "https://images.unsplash.com/photo-1529444433747-6e63fd64b7c5?w=800",
    badge: "Restricted",
    description: "The ancient forbidden kingdom — ochre cliffs, cave monasteries, and the walled city of Lo Manthang. One of Nepal's most extraordinary destinations.",
    stats: [{ label: "Altitude", value: "3,800m+" }, { label: "Permit Required", value: "Yes" }],
  },
  {
    title: "Jomsom & Muktinath",
    href: "/destinations/annapurna-region/jomsom-muktinath",
    image: "https://images.unsplash.com/photo-1573165706638-5e37e02c8d20?w=800",
    description: "Fly or trek into Jomsom, then journey to Muktinath — one of the most sacred pilgrimage sites in Hinduism and Buddhism at 3,800m.",
    stats: [{ label: "Altitude", value: "3,800m" }],
  },
];

export default async function AnnapurnaRegionDestinationPage() {
  const cms = await getPageContent("destinations-annapurna");
  return (
    <RegionListingPage
      heroImage="https://images.unsplash.com/photo-1565073182887-6bcefbe225b1?w=1600"
      heroAlt="Annapurna region Nepal"
      eyebrow="Destinations"
      heading="Annapurna Region"
      subheading="Nepal's most diverse trekking region — from the lake city of Pokhara to the ancient kingdom of Mustang."
      intro="The Annapurna Conservation Area, the world's most visited trekking destination by permit numbers, offers an extraordinary range of landscapes and cultures. Subtropical forests, terraced farmland, Gurung and Thakali villages, high alpine desert, and 8,000m peaks — all within a single circuit."
      cards={cards}
      adminHeroImage={cms.heroImage}
      adminGallery={cms.galleryImages} adminHeading={cms.heading} adminSubheading={cms.subheading} adminIntro={cms.intro} adminSections={cms.customSections}
    />
  );
}
