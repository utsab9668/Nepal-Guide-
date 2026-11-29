import RegionListingPage from "@/components/shared/RegionListingPage";
import { getPageContent } from "@/lib/page-content";
export const dynamic = "force-dynamic";

export const metadata = {
  title: "India Destinations",
  description: "Explore India's Himalayan regions — Ladakh, Sikkim, Spiti Valley, Uttarakhand and the great pilgrim trails.",
};

const cards = [
  {
    title: "Ladakh",
    href: "/contact-us",
    image: "https://images.unsplash.com/photo-1575728252059-db39e3f98f27?w=800",
    description: "The Land of High Passes — a cold desert plateau at the top of the world, with Buddhist monasteries, turquoise lakes, and stark Himalayan beauty.",
    badge: "Top Pick",
    stats: [{ label: "Altitude", value: "3,500m+" }, { label: "Best Season", value: "Jun–Sep" }],
  },
  {
    title: "Spiti Valley",
    href: "/contact-us",
    image: "https://images.unsplash.com/photo-1529444433747-6e63fd64b7c5?w=800",
    description: "A remote, high-altitude cold desert in Himachal Pradesh, surrounded by ancient Buddhist monasteries and staggering landscapes.",
    stats: [{ label: "Altitude", value: "3,800m+" }, { label: "Best Season", value: "May–Oct" }],
  },
  {
    title: "Sikkim",
    href: "/contact-us",
    image: "https://images.unsplash.com/photo-1565073182887-6bcefbe225b1?w=800",
    description: "India's smallest state packs extraordinary biodiversity, Buddhist culture, and views of Kangchenjunga, the world's third-highest peak.",
    stats: [{ label: "Highest Peak", value: "8,586m" }, { label: "Best Season", value: "Mar–May, Oct–Nov" }],
  },
  {
    title: "Uttarakhand (Char Dham)",
    href: "/contact-us",
    image: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800",
    description: "The abode of the gods — Badrinath, Kedarnath, Gangotri, and Yamunotri form one of Hinduism's most sacred pilgrimage circuits.",
    badge: "Pilgrimage",
    stats: [{ label: "Best Season", value: "May–Jun, Sep–Oct" }],
  },
  {
    title: "Zanskar Valley",
    href: "/contact-us",
    image: "https://images.unsplash.com/photo-1573165706638-5e37e02c8d20?w=800",
    description: "One of India's most isolated valleys, accessible for only a few months each year. The frozen Zanskar River becomes a unique winter trekking route.",
    stats: [{ label: "Altitude", value: "3,500m+" }],
  },
  {
    title: "Arunachal Pradesh",
    href: "/contact-us",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800",
    description: "India's far east Himalayan frontier — tribal cultures, ancient Buddhist monasteries, and pristine forests bordering Tibet and Myanmar.",
    badge: "Restricted Area",
    stats: [{ label: "Best Season", value: "Oct–Apr" }],
  },
];

export default async function IndiaDestinationsPage() {
  const cms = await getPageContent("destinations-india");
  return (
    <RegionListingPage
      heroImage="https://images.unsplash.com/photo-1575728252059-db39e3f98f27?w=1600"
      heroAlt="India Himalayan regions"
      eyebrow="Destinations"
      heading="India"
      subheading="From the high deserts of Ladakh to the sacred ghats of the Ganges — India's Himalayan regions offer infinite variety."
      intro="India's northern Himalayan belt stretches from Kashmir in the west to Arunachal Pradesh in the east. It encompasses radically different landscapes, religions, and cultures, all connected by the great mountain chain. We specialize in the high-altitude trekking and cultural regions of this remarkable arc."
      cards={cards}
      adminHeroImage={cms.heroImage}
      adminGallery={cms.galleryImages} adminHeading={cms.heading} adminSubheading={cms.subheading} adminIntro={cms.intro} adminSections={cms.customSections}
    />
  );
}
