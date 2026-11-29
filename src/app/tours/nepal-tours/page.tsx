import RegionListingPage from "@/components/shared/RegionListingPage";
import { getPageContent } from "@/lib/page-content";
export const dynamic = "force-dynamic";

export const metadata = {
  title: "Nepal Tours",
  description: "Cultural tours, city tours, and sightseeing packages exploring Nepal's heritage cities, temples, and natural wonders.",
};

const cards = [
  {
    title: "Kathmandu Valley Heritage Tour",
    href: "/contact-us",
    image: "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=800",
    description: "Explore 7 UNESCO World Heritage Sites in Kathmandu Valley — Pashupatinath, Boudhanath, Swayambhunath, Patan, and more.",
    badge: "Best Seller",
    stats: [{ label: "Duration", value: "3–5 Days" }, { label: "Difficulty", value: "Easy" }],
  },
  {
    title: "Pokhara & Annapurna Foothills",
    href: "/contact-us",
    image: "https://images.unsplash.com/photo-1565073182887-6bcefbe225b1?w=800",
    description: "Nepal's most beautiful lake city with direct views of the Annapurna Massif, Machhapuchhre, and Dhaulagiri. Boat rides, cave temples, and sunrise tours.",
    stats: [{ label: "Duration", value: "2–4 Days" }],
  },
  {
    title: "Lumbini Pilgrimage",
    href: "/contact-us",
    image: "https://images.unsplash.com/photo-1573165706638-5e37e02c8d20?w=800",
    description: "Visit the birthplace of Siddhartha Gautama (Buddha) — the sacred UNESCO gardens, Maya Devi Temple, and international monastery zone.",
    badge: "Pilgrimage",
    stats: [{ label: "Duration", value: "1–2 Days" }],
  },
  {
    title: "Chitwan National Park",
    href: "/tours/jungle-safari",
    image: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800",
    description: "UNESCO World Heritage jungle safari — spot rhinos, tigers, elephants, and crocodiles in one of Asia's finest wildlife reserves.",
    stats: [{ label: "Duration", value: "2–3 Days" }],
  },
  {
    title: "Bandipur & Hilly Villages",
    href: "/contact-us",
    image: "https://images.unsplash.com/photo-1529444433747-6e63fd64b7c5?w=800",
    description: "Step back in time in this preserved Newari hilltop town, surrounded by panoramic mountain views and traditional architecture.",
    stats: [{ label: "Duration", value: "1–2 Days" }],
  },
  {
    title: "Nepal Cultural Combo",
    href: "/contact-us",
    image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800",
    description: "A complete Nepal experience — Kathmandu heritage, Pokhara lakes, Chitwan jungle, and a short trek. The perfect introduction to the country.",
    badge: "Popular",
    stats: [{ label: "Duration", value: "10–14 Days" }],
  },
];

export default async function NepalToursPage() {
  const cms = await getPageContent("tours-nepal");
  return (
    <RegionListingPage
      heroImage="https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=1600"
      heroAlt="Nepal cultural tours"
      eyebrow="Tours"
      heading="Nepal Tours"
      subheading="From UNESCO heritage sites to wildlife safaris — experience every dimension of Nepal's extraordinary culture and nature."
      cards={cards}
      adminHeroImage={cms.heroImage}
      adminGallery={cms.galleryImages} adminHeading={cms.heading} adminSubheading={cms.subheading} adminIntro={cms.intro} adminSections={cms.customSections}
    />
  );
}
