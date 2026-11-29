import RegionListingPage from "@/components/shared/RegionListingPage";
import { getPageContent } from "@/lib/page-content";
export const dynamic = "force-dynamic";

export const metadata = {
  title: "Photography Tours Nepal",
  description: "Specialist photography tours in Nepal — mountains, culture, wildlife, and festivals. Led by expert guides who know the best light and locations.",
};

const cards = [
  {
    title: "Himalayan Sunrise Photography",
    href: "/contact-us",
    image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800",
    description: "Capture first light on Everest, Ama Dablam, and the Khumbu peaks from classic vantage points like Kala Patthar, Gokyo Ri, and Chola Pass.",
    badge: "Most Popular",
    stats: [{ label: "Duration", value: "14–18 Days" }, { label: "Best Season", value: "Oct–Nov, Mar–Apr" }],
  },
  {
    title: "Kathmandu Culture & Streets",
    href: "/contact-us",
    image: "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=800",
    description: "Early morning markets, temple rituals, street portraits, and festivals — Kathmandu offers world-class documentary photography.",
    stats: [{ label: "Duration", value: "3–5 Days" }],
  },
  {
    title: "Annapurna Landscape Tour",
    href: "/contact-us",
    image: "https://images.unsplash.com/photo-1565073182887-6bcefbe225b1?w=800",
    description: "Classic Himalayan scenery from the Annapurna Circuit — terraced fields, Gurung villages, Thorung La, and the Gandaki River gorge.",
    stats: [{ label: "Duration", value: "15–20 Days" }],
  },
  {
    title: "Wildlife Photography — Chitwan",
    href: "/contact-us",
    image: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800",
    description: "Specialised wildlife photography with trained naturalist guides — rhino, tiger, sloth bear, gharial crocodile, and 500+ bird species.",
    stats: [{ label: "Duration", value: "3–5 Days" }, { label: "Best Season", value: "Nov–Mar" }],
  },
  {
    title: "Nepal Festival Photography",
    href: "/tours/festival-treks",
    image: "https://images.unsplash.com/photo-1573165706638-5e37e02c8d20?w=800",
    description: "Time your trip to capture Holi, Dashain, Tihar, Indra Jatra, Mani Rimdu, or Yartung — Nepal's festival calendar is extraordinary.",
    badge: "Special Interest",
    stats: [{ label: "Best Festivals", value: "Oct, Nov, Mar" }],
  },
  {
    title: "Mustang Landscapes",
    href: "/contact-us",
    image: "https://images.unsplash.com/photo-1529444433747-6e63fd64b7c5?w=800",
    description: "The ancient walled city of Lo Manthang, ochre cliffs, sky caves, and Tibetan-influenced villages in one of Nepal's most photogenic restricted zones.",
    stats: [{ label: "Duration", value: "14–16 Days" }, { label: "Best Season", value: "May–Oct" }],
  },
];

export default async function PhotographyToursPage() {
  const cms = await getPageContent("tours-photography");
  return (
    <RegionListingPage
      heroImage="https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=1600"
      heroAlt="Photography tours Nepal"
      eyebrow="Specialist Tours"
      heading="Photography Tours"
      subheading="Nepal is a photographer's paradise — from golden-hour Himalayan peaks to vibrant street festivals, every frame tells a story."
      intro="Our photography tours are designed around optimal light, local access, and unhurried schedules. Guides understand composition, timing, and the best viewpoints. Small groups ensure you're never competing for the shot."
      cards={cards}
      adminHeroImage={cms.heroImage}
      adminGallery={cms.galleryImages} adminHeading={cms.heading} adminSubheading={cms.subheading} adminIntro={cms.intro} adminSections={cms.customSections}
    />
  );
}
