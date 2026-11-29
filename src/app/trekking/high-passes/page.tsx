import RegionListingPage from "@/components/shared/RegionListingPage";
import { getPageContent } from "@/lib/page-content";
export const dynamic = "force-dynamic";

export const metadata = {
  title: "High Passes Nepal Trekking",
  description:
    "Cross Nepal's most dramatic mountain passes above 5,000m — Thorung La, Renjo La, Cho La, Kongma La, and Tashi Lapcha. Challenging and spectacular high-altitude trekking routes.",
};

const cards = [
  {
    title: "Thorung La Pass (5,416m)",
    href: "/contact-us",
    image: "https://images.unsplash.com/photo-1565073182887-6bcefbe225b1?w=800",
    description:
      "Thorung La is Nepal's most famous trekking pass, the high point of the Annapurna Circuit crossing from Manang to Muktinath. The crossing is a long, demanding day on snowfields and rocky terrain but rewards with sweeping views and the satisfaction of completing one of the world's great pass crossings.",
    badge: "Most Famous",
    stats: "16 Days",
  },
  {
    title: "Three Passes Trek",
    href: "/contact-us",
    image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800",
    description:
      "The Three Passes circuit in the Everest region crosses Renjo La (5,360m), Cho La (5,420m), and Kongma La (5,535m) in a single itinerary. Each pass offers dramatically different terrain and perspectives, and the route links the Gokyo Lakes, Everest Base Camp, and Chhukung valley.",
    badge: "Triple Pass",
    stats: "18 Days",
  },
  {
    title: "Tashi Lapcha (5,755m)",
    href: "/contact-us",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800",
    description:
      "The Tashi Lapcha is a legendary high-altitude pass linking the Rolwaling valley to the Khumbu, requiring fixed ropes on the steep headwall. It is the most technically demanding pass on this list and is best attempted by trekkers with prior glacier travel and crampon experience.",
    badge: "Technical",
    stats: "19 Days",
  },
  {
    title: "Mera La (5,415m)",
    href: "/contact-us",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800",
    description:
      "The Mera La is a high glacier pass connecting the Hinku valley to the Hongu Basin, often used as part of combined Mera Peak and Island Peak expeditions. The pass crossing involves straightforward glacier walking and offers stunning views across the Makalu Barun wilderness.",
    stats: "20 Days",
  },
  {
    title: "Shipton La (5,206m)",
    href: "/contact-us",
    image: "https://images.unsplash.com/photo-1575728252059-db39e3f98f27?w=800",
    description:
      "Shipton La is a remote pass in the far east of Nepal, used to connect trekking routes through the Arun valley and beyond. Named after the legendary British mountaineer Eric Shipton, it rewards exploratory trekkers with solitude, raw Himalayan scenery, and encounters with remote Rai communities.",
    badge: "Remote Explorer",
    stats: "21 Days",
  },
  {
    title: "Amphu Lapcha (5,845m)",
    href: "/contact-us",
    image: "https://images.unsplash.com/photo-1529444433747-6e63fd64b7c5?w=800",
    description:
      "Amphu Lapcha is one of Nepal's highest and most challenging glacier passes, connecting the Imja Valley to the Hongu Basin. The crossing demands technical climbing skills, requires fixed ropes on the headwall, and stands at the boundary between high trekking and genuine mountaineering.",
    badge: "Expert Route",
    stats: "22 Days",
  },
];

export default async function HighPassesTrekkingPage() {
  const cms = await getPageContent("trekking-high-passes");
  return (
    <RegionListingPage
      heroImage="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1600"
      heroAlt="High Passes of Nepal"
      eyebrow="Above 5,000m"
      heading="High Passes of Nepal"
      subheading="Cross Nepal's most dramatic mountain passes — Thorung La, Renjo La, Cho La, Kongma La, and Tashi Lapcha."
      cards={cards}
      adminHeroImage={cms.heroImage}
      adminGallery={cms.galleryImages} adminHeading={cms.heading} adminSubheading={cms.subheading} adminIntro={cms.intro} adminSections={cms.customSections}
    />
  );
}
