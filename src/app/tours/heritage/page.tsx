import RegionListingPage from "@/components/shared/RegionListingPage";
import { getPageContent } from "@/lib/page-content";
export const dynamic = "force-dynamic";

export const metadata = {
  title: "Heritage Tours Nepal",
  description: "UNESCO World Heritage Site tours in Nepal — Kathmandu Valley's ancient temples, palaces, and sacred sites with expert cultural guides.",
};

const cards = [
  {
    title: "Kathmandu Durbar Square",
    href: "/contact-us",
    image: "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=800",
    badge: "UNESCO",
    description: "The ancient royal palace complex at the heart of Kathmandu — a living museum of Newari art and architecture with intricately carved temples and courtyards.",
    stats: [{ label: "Duration", value: "Half Day" }, { label: "Entry", value: "USD 15" }],
  },
  {
    title: "Swayambhunath (Monkey Temple)",
    href: "/contact-us",
    image: "https://images.unsplash.com/photo-1573165706638-5e37e02c8d20?w=800",
    badge: "UNESCO",
    description: "One of the oldest religious sites in Nepal, perched on a hilltop above Kathmandu. The all-seeing eyes of Buddha painted on the stupa gaze out in all four directions.",
    stats: [{ label: "Altitude", value: "1,336m" }, { label: "Built", value: "5th Century" }],
  },
  {
    title: "Pashupatinath Temple",
    href: "/contact-us",
    image: "https://images.unsplash.com/photo-1565073182887-6bcefbe225b1?w=800",
    badge: "UNESCO | Sacred",
    description: "The most sacred Hindu temple in Nepal, dedicated to Lord Shiva. The cremation ghats on the banks of the Bagmati River offer a profound and moving experience.",
    stats: [{ label: "Best Time", value: "Sunrise / Sunset" }],
  },
  {
    title: "Boudhanath Stupa",
    href: "/contact-us",
    image: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800",
    badge: "UNESCO",
    description: "One of the largest stupas in the world, the spiritual centre of Tibetan Buddhism in Nepal. The surrounding lane of monasteries, cafés, and thangka shops is endlessly fascinating.",
    stats: [{ label: "Circumference", value: "100m" }],
  },
  {
    title: "Patan Durbar Square",
    href: "/contact-us",
    image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800",
    badge: "UNESCO",
    description: "Patan (Lalitpur) has the finest collection of medieval Newari architecture in Nepal — a concentration of temples, courtyards, and artisan workshops.",
    stats: [{ label: "Duration", value: "Half Day" }],
  },
  {
    title: "Bhaktapur — Medieval City",
    href: "/contact-us",
    image: "https://images.unsplash.com/photo-1529444433747-6e63fd64b7c5?w=800",
    badge: "UNESCO | Best Preserved",
    description: "The best preserved of the three Kathmandu Valley city kingdoms — Bhaktapur feels like a living medieval city with its 55-window palace, pottery square, and weaving workshops.",
    stats: [{ label: "Duration", value: "Full Day" }],
  },
];

export default async function HeritageToursPage() {
  const cms = await getPageContent("tours-heritage");
  return (
    <RegionListingPage
      heroImage="https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=1600"
      heroAlt="Heritage tours Nepal"
      eyebrow="Culture & History"
      heading="Heritage Tours"
      subheading="Nepal's Kathmandu Valley holds seven UNESCO World Heritage Sites within a 15km radius — an unmatched concentration of ancient art and architecture."
      intro="The Kathmandu Valley was once three rival kingdoms — Kathmandu, Patan, and Bhaktapur — and each left behind extraordinary temples, palaces, and squares. Our heritage tours are led by NATTA-licensed cultural guides with deep knowledge of Newari art, Hindu and Buddhist iconography, and the living traditions still practised today."
      cards={cards}
      adminHeroImage={cms.heroImage}
      adminGallery={cms.galleryImages} adminHeading={cms.heading} adminSubheading={cms.subheading} adminIntro={cms.intro} adminSections={cms.customSections}
    />
  );
}
