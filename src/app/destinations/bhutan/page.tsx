import RegionListingPage from "@/components/shared/RegionListingPage";
import { getPageContent } from "@/lib/page-content";
export const dynamic = "force-dynamic";

export const metadata = {
  title: "Bhutan Destinations",
  description: "Discover the Kingdom of Bhutan — the last Himalayan Buddhist kingdom with pristine landscapes and ancient monasteries.",
};

const cards = [
  {
    title: "Paro Valley",
    href: "/contact-us",
    image: "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=800",
    description: "Home to Paro Taktsang (Tiger's Nest), one of the most iconic monasteries in the world, perched on a sheer cliff face.",
    badge: "Iconic",
    stats: [{ label: "Altitude", value: "2,200m" }, { label: "Best Season", value: "Mar–May, Sep–Nov" }],
  },
  {
    title: "Thimphu",
    href: "/contact-us",
    image: "https://images.unsplash.com/photo-1573165706638-5e37e02c8d20?w=800",
    description: "Bhutan's capital city blends tradition with modernity — visit the Tashichho Dzong, Buddha Dordenma statue, and vibrant local markets.",
    stats: [{ label: "Altitude", value: "2,350m" }],
  },
  {
    title: "Punakha Valley",
    href: "/contact-us",
    image: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800",
    description: "A warm valley filled with rice paddies and home to Punakha Dzong, Bhutan's most beautiful fortress-monastery at the confluence of two rivers.",
    stats: [{ label: "Altitude", value: "1,200m" }, { label: "Best Season", value: "Feb–Apr, Oct–Dec" }],
  },
  {
    title: "Bumthang Valley",
    href: "/contact-us",
    image: "https://images.unsplash.com/photo-1565073182887-6bcefbe225b1?w=800",
    description: "The spiritual heartland of Bhutan with the highest concentration of ancient temples, monasteries, and sacred sites in the country.",
    stats: [{ label: "Altitude", value: "2,800m" }],
  },
  {
    title: "Haa Valley",
    href: "/contact-us",
    image: "https://images.unsplash.com/photo-1529444433747-6e63fd64b7c5?w=800",
    description: "One of Bhutan's last frontiers — a pristine, secluded valley that only opened to tourists in 2002, known for its untouched beauty.",
    badge: "Off the Beaten Path",
    stats: [{ label: "Altitude", value: "2,670m" }],
  },
  {
    title: "Snowman Trek",
    href: "/contact-us",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800",
    description: "One of the world's most challenging and remote treks, crossing 11 high passes through the least-visited parts of Bhutan.",
    badge: "Expert Level",
    stats: [{ label: "Duration", value: "25–30 Days" }, { label: "Max Pass", value: "5,320m" }],
  },
];

export default async function BhutanDestinationsPage() {
  const cms = await getPageContent("destinations-bhutan");
  return (
    <RegionListingPage
      heroImage="https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=1600"
      heroAlt="Bhutan Kingdom"
      eyebrow="Destinations"
      heading="Bhutan"
      subheading="The Last Shangri-La — a Buddhist kingdom that measures success in Gross National Happiness, not GDP."
      intro="Bhutan is one of the world's most unique destinations. A carbon-negative country with strict visitor limits, it has preserved its ancient culture, pristine forests, and dramatic Himalayan landscapes almost completely intact. Every visit directly supports conservation and community."
      cards={cards}
      adminHeroImage={cms.heroImage}
      adminGallery={cms.galleryImages} adminHeading={cms.heading} adminSubheading={cms.subheading} adminIntro={cms.intro} adminSections={cms.customSections}
    />
  );
}
