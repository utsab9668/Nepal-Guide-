import RegionListingPage from "@/components/shared/RegionListingPage";
import { getPageContent } from "@/lib/page-content";
export const dynamic = "force-dynamic";

export const metadata = {
  title: "Nepal Destinations",
  description: "Explore Nepal's most spectacular trekking regions — Everest, Annapurna, Langtang, Manaslu, Mustang and more.",
};

const cards = [
  {
    title: "Everest Region",
    href: "/trekking/everest-region",
    image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800",
    description: "Home to the world's highest peak, the Everest region offers iconic trails including EBC, Gokyo Lakes, and the Three Passes circuit.",
    badge: "Most Popular",
    stats: [{ label: "Highest Point", value: "8,849m" }, { label: "Best Season", value: "Mar–May, Oct–Nov" }],
  },
  {
    title: "Annapurna Region",
    href: "/trekking/annapurna-region",
    image: "https://images.unsplash.com/photo-1565073182887-6bcefbe225b1?w=800",
    description: "The Annapurna Circuit and Sanctuary are classics — dramatic scenery, diverse cultures, and world-class trekking routes.",
    stats: [{ label: "Highest Point", value: "8,091m" }, { label: "Best Season", value: "Mar–May, Oct–Nov" }],
  },
  {
    title: "Langtang Region",
    href: "/trekking/langtang-region",
    image: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800",
    description: "Often called the 'Valley of Glaciers', Langtang offers a quieter Himalayan experience with rich Tamang culture.",
    stats: [{ label: "Highest Point", value: "7,246m" }, { label: "Best Season", value: "Mar–May, Sep–Nov" }],
  },
  {
    title: "Manaslu Region",
    href: "/trekking/manaslu-region",
    image: "https://images.unsplash.com/photo-1529444433747-6e63fd64b7c5?w=800",
    description: "A restricted and remote circuit around the world's eighth highest peak, offering authentic off-the-beaten-path adventure.",
    stats: [{ label: "Highest Point", value: "8,163m" }, { label: "Best Season", value: "Mar–May, Sep–Nov" }],
  },
  {
    title: "Rolwaling Region",
    href: "/trekking/rolwaling-region",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800",
    description: "A hidden gem connecting the Khumbu and Rolwaling valleys via the challenging Tashi Lapcha pass, for experienced trekkers.",
    stats: [{ label: "Best Season", value: "Apr–May, Oct" }],
  },
  {
    title: "Mustang Region",
    href: "/destinations/mustang-region",
    image: "https://images.unsplash.com/photo-1573165706638-5e37e02c8d20?w=800",
    description: "The ancient forbidden kingdom of Lo — arid landscapes, cave monasteries, and medieval walled cities unlike anywhere else.",
    badge: "Restricted Area",
    stats: [{ label: "Best Season", value: "May–Oct" }],
  },
];

export default async function NepalDestinationsPage() {
  const cms = await getPageContent("destinations-nepal");
  return (
    <RegionListingPage
      heroImage="https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=1600"
      heroAlt="Nepal destinations"
      eyebrow="Destinations"
      heading="Nepal"
      subheading="From the highest mountains on Earth to lush subtropical jungles — Nepal is a world of adventure in one country."
      intro="Nepal holds eight of the world's fourteen 8,000m peaks and offers trekking routes for every level, from comfortable teahouse trails to remote wilderness expeditions. Each region has its own culture, landscape, and character."
      cards={cards}
      adminHeroImage={cms.heroImage}
      adminGallery={cms.galleryImages} adminHeading={cms.heading} adminSubheading={cms.subheading} adminIntro={cms.intro} adminSections={cms.customSections}
    />
  );
}
