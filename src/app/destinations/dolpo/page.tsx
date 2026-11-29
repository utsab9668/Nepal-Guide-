import RegionListingPage from "@/components/shared/RegionListingPage";
import { getPageContent } from "@/lib/page-content";
export const dynamic = "force-dynamic";

export const metadata = {
  title: "Dolpo — Destinations",
  description: "Nepal's most remote and mysterious region — Upper Dolpo, Shey Phoksundo Lake, Bon culture, and landscapes that inspired Peter Matthiessen's The Snow Leopard.",
};

const cards = [
  {
    title: "Shey Phoksundo Lake",
    href: "/contact-us",
    image: "https://images.unsplash.com/photo-1529444433747-6e63fd64b7c5?w=800",
    badge: "Most Beautiful",
    description: "Nepal's deepest lake at 3,611m, with extraordinary turquoise waters surrounded by ochre cliffs and pine forest. One of the most beautiful places on Earth.",
    stats: [{ label: "Altitude", value: "3,611m" }, { label: "Depth", value: "145m" }],
  },
  {
    title: "Upper Dolpo",
    href: "/contact-us",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800",
    badge: "Most Remote",
    description: "The most restricted and remote region in Nepal — a Tibetan plateau at 4,000m+ where the ancient Bon religion survives and snow leopards still roam.",
    stats: [{ label: "Permit", value: "USD 500/10 days" }, { label: "Best Season", value: "Jun–Sep" }],
  },
  {
    title: "Shey Gompa",
    href: "/contact-us",
    image: "https://images.unsplash.com/photo-1573165706638-5e37e02c8d20?w=800",
    description: "The Crystal Mountain monastery at 4,760m — the spiritual heart of Upper Dolpo, made famous by Peter Matthiessen's 'The Snow Leopard'. A profound pilgrimage destination.",
    stats: [{ label: "Altitude", value: "4,760m" }],
  },
  {
    title: "Lower Dolpo",
    href: "/contact-us",
    image: "https://images.unsplash.com/photo-1575728252059-db39e3f98f27?w=800",
    description: "More accessible than Upper Dolpo but equally wild — the Phoksundo Lake and Ringmo village can be reached on a 10–12 day trek from Juphal.",
    stats: [{ label: "Duration", value: "10–12 Days" }, { label: "Permit", value: "Standard TIMS" }],
  },
  {
    title: "Bon Culture Villages",
    href: "/contact-us",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800",
    description: "Dolpo is one of the last places where Bon, Tibet's pre-Buddhist religion, is actively practiced. Ancient monasteries, sky burials, and shamanic traditions survive here.",
    stats: [{ label: "Best Season", value: "Jun–Sep" }],
  },
  {
    title: "Snow Leopard Trek",
    href: "/contact-us",
    image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800",
    badge: "Wildlife Special",
    description: "Upper Dolpo has one of the highest snow leopard densities in Nepal. Winter treks with specialist naturalist guides offer the best sighting opportunities.",
    stats: [{ label: "Best Season", value: "Nov–Feb" }, { label: "Difficulty", value: "Extreme" }],
  },
];

export default async function DolpoDestinationPage() {
  const cms = await getPageContent("destinations-dolpo");
  return (
    <RegionListingPage
      heroImage="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1600"
      heroAlt="Dolpo Nepal"
      eyebrow="Destinations"
      heading="Dolpo"
      subheading="Nepal's last true wilderness — a hidden Tibetan plateau where ancient culture, snow leopards, and turquoise lakes await the most adventurous travellers."
      intro="Dolpo inspired one of the great travel books — Peter Matthiessen's 'The Snow Leopard' — and the region has barely changed since. Upper Dolpo requires the most expensive restricted area permit in Nepal (USD 500 per 10 days), which ensures it remains genuinely remote. The reward is a world completely unlike anywhere else."
      cards={cards}
      adminHeroImage={cms.heroImage}
      adminGallery={cms.galleryImages} adminHeading={cms.heading} adminSubheading={cms.subheading} adminIntro={cms.intro} adminSections={cms.customSections}
    />
  );
}
