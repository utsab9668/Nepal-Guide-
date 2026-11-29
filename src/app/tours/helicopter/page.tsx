import RegionListingPage from "@/components/shared/RegionListingPage";
import { getPageContent } from "@/lib/page-content";
export const dynamic = "force-dynamic";

export const metadata = {
  title: "Helicopter Tours Nepal",
  description: "Luxury helicopter tours over Everest, Annapurna, and beyond. See the highest mountains on Earth from the air.",
};

const cards = [
  {
    title: "Everest Base Camp Helicopter Tour",
    href: "/contact-us",
    image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800",
    description: "Fly over the Khumbu Icefall, hover above Everest Base Camp at 5,364m, and land at Kala Patthar for a champagne breakfast with Everest views.",
    badge: "Most Popular",
    stats: [{ label: "Duration", value: "4–5 Hours" }, { label: "Max Alt", value: "5,644m" }],
  },
  {
    title: "Annapurna Base Camp Helicopter",
    href: "/contact-us",
    image: "https://images.unsplash.com/photo-1565073182887-6bcefbe225b1?w=800",
    description: "Fly into the Annapurna Sanctuary and land at the base camp surrounded by a 360° amphitheatre of 7,000m+ peaks.",
    stats: [{ label: "Duration", value: "3–4 Hours" }, { label: "Max Alt", value: "4,130m" }],
  },
  {
    title: "Langtang Helicopter Tour",
    href: "/contact-us",
    image: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800",
    description: "Fly over the Valley of Glaciers, Langtang Lirung (7,246m), and the remote Tamang villages of the Langtang National Park.",
    stats: [{ label: "Duration", value: "2–3 Hours" }],
  },
  {
    title: "Mustang Helicopter Expedition",
    href: "/contact-us",
    image: "https://images.unsplash.com/photo-1529444433747-6e63fd64b7c5?w=800",
    description: "Fly over the dramatic Kali Gandaki gorge and the ancient walled city of Lo Manthang — the most inaccessible kingdom in the Himalayas.",
    stats: [{ label: "Duration", value: "Full Day" }],
  },
  {
    title: "High Passes Aerial Tour",
    href: "/contact-us",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800",
    description: "Fly across Nepal's high passes — Thorung La, Renjo La, Cho La, and more — in a single breathtaking day.",
    stats: [{ label: "Duration", value: "Full Day" }],
  },
  {
    title: "Mountain Medevac & Rescue",
    href: "/contact-us",
    image: "https://images.unsplash.com/photo-1573165706638-5e37e02c8d20?w=800",
    description: "We arrange high-altitude helicopter rescue and medevac services for trekking emergencies. Available 24/7 during trekking season.",
    badge: "Safety Service",
    stats: [{ label: "Coverage", value: "All Nepal" }, { label: "Availability", value: "24/7" }],
  },
];

export default async function HelicopterToursPage() {
  const cms = await getPageContent("tours-helicopter");
  return (
    <RegionListingPage
      heroImage="https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=1600"
      heroAlt="Helicopter tours Nepal"
      eyebrow="Luxury Adventures"
      heading="Helicopter Tours"
      subheading="See the Himalayas from above — soar over glaciers, land at base camps, and experience views no road can reach."
      intro="Our helicopter tours use modern B3 and B3e Ecureuil helicopters operated by Nepal's most experienced high-altitude pilots. All flights are subject to weather and must be booked with flexibility. Private charters and group tours available."
      cards={cards}
      adminHeroImage={cms.heroImage}
      adminGallery={cms.galleryImages} adminHeading={cms.heading} adminSubheading={cms.subheading} adminIntro={cms.intro} adminSections={cms.customSections}
    />
  );
}
