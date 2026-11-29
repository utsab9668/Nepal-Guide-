import RegionListingPage from "@/components/shared/RegionListingPage";
import { getPageContent } from "@/lib/page-content";
export const dynamic = "force-dynamic";

export const metadata = {
  title: "Jungle Safari Nepal",
  description: "Wildlife safaris in Nepal's national parks — Chitwan and Bardia. Rhinos, tigers, elephants, and over 500 bird species.",
};

const cards = [
  {
    title: "Chitwan National Park Safari",
    href: "/contact-us",
    image: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800",
    description: "UNESCO World Heritage site and home to one-horned rhinos, Bengal tigers, gharial crocodiles, and wild elephants in the Terai lowlands.",
    badge: "Most Popular",
    stats: [{ label: "Duration", value: "2–4 Days" }, { label: "Big 5", value: "Tiger, Rhino, Elephant…" }],
  },
  {
    title: "Bardia National Park",
    href: "/contact-us",
    image: "https://images.unsplash.com/photo-1573165706638-5e37e02c8d20?w=800",
    description: "Nepal's largest national park and far less visited than Chitwan — higher tiger density and a more immersive wilderness experience.",
    badge: "Off the Beaten Path",
    stats: [{ label: "Duration", value: "3–5 Days" }, { label: "Tigers", value: "High Density" }],
  },
  {
    title: "Elephant Safari",
    href: "/contact-us",
    image: "https://images.unsplash.com/photo-1529444433747-6e63fd64b7c5?w=800",
    description: "Experience the jungle from the back of an elephant — navigate tall grass and forest to spot rhino and deer at close range.",
    stats: [{ label: "Duration", value: "2–3 Hours" }],
  },
  {
    title: "Canoe & River Safari",
    href: "/contact-us",
    image: "https://images.unsplash.com/photo-1565073182887-6bcefbe225b1?w=800",
    description: "Drift silently along the Rapti River on a dugout canoe — spot gharial crocodiles, marsh mugger crocodiles, and hundreds of bird species.",
    stats: [{ label: "Duration", value: "1–2 Hours" }],
  },
  {
    title: "Birding Safari Nepal",
    href: "/contact-us",
    image: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800",
    description: "Nepal has over 870 bird species. Chitwan and Koshi Tappu Wildlife Reserve are globally recognised birding hotspots.",
    badge: "Specialist",
    stats: [{ label: "Bird Species", value: "870+" }, { label: "Best Season", value: "Nov–Apr" }],
  },
  {
    title: "Koshi Tappu Wetlands",
    href: "/contact-us",
    image: "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=800",
    description: "Nepal's only Ramsar wetland site — a world-class bird sanctuary and home to the last wild water buffaloes in South Asia.",
    stats: [{ label: "Duration", value: "2–3 Days" }, { label: "Best Season", value: "Oct–Apr" }],
  },
];

export default async function JungleSafariPage() {
  const cms = await getPageContent("tours-safari");
  return (
    <RegionListingPage
      heroImage="https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1600"
      heroAlt="Jungle safari Nepal"
      eyebrow="Wildlife"
      heading="Jungle Safari"
      subheading="Nepal's southern Terai lowlands hide a world-class wildlife wilderness — rhinos, tigers, and 870+ bird species."
      intro="Nepal's national parks are among Asia's finest wildlife destinations. The Terai, Nepal's subtropical lowlands, lie at the base of the Himalayas and form a contiguous wildlife corridor with India's tiger reserves. All safaris use trained naturalist guides and follow strict park regulations."
      cards={cards}
      adminHeroImage={cms.heroImage}
      adminGallery={cms.galleryImages} adminHeading={cms.heading} adminSubheading={cms.subheading} adminIntro={cms.intro} adminSections={cms.customSections}
    />
  );
}
