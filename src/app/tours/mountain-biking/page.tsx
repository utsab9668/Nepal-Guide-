import RegionListingPage from "@/components/shared/RegionListingPage";
import { getPageContent } from "@/lib/page-content";
export const dynamic = "force-dynamic";

export const metadata = {
  title: "Mountain Biking Nepal",
  description: "Epic mountain biking routes in Nepal — Mustang, Annapurna Circuit, Kathmandu Valley single-tracks, and the ultimate Himalayan descent.",
};

const cards = [
  {
    title: "Mustang Mountain Bike Expedition",
    href: "/contact-us",
    image: "https://images.unsplash.com/photo-1529444433747-6e63fd64b7c5?w=800",
    description: "One of the world's greatest mountain bike adventures — ride through the ancient kingdom of Lo on high desert trails above 4,000m.",
    badge: "Epic Route",
    stats: [{ label: "Duration", value: "14–16 Days" }, { label: "Difficulty", value: "Challenging" }],
  },
  {
    title: "Annapurna Circuit by Bike",
    href: "/contact-us",
    image: "https://images.unsplash.com/photo-1565073182887-6bcefbe225b1?w=800",
    description: "Ride the classic Annapurna Circuit — a legendary route through dramatic gorges, high passes, and remote villages.",
    stats: [{ label: "Duration", value: "12–15 Days" }, { label: "Max Alt", value: "5,416m" }],
  },
  {
    title: "Kathmandu Valley Trails",
    href: "/contact-us",
    image: "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=800",
    description: "World-class single-track riding through forest trails, terraced farmland, and heritage villages around the Kathmandu Valley rim.",
    stats: [{ label: "Duration", value: "1–5 Days" }, { label: "Difficulty", value: "Moderate" }],
  },
  {
    title: "Himalayan Descent — Thorung La",
    href: "/contact-us",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800",
    description: "Summit Thorung La pass (5,416m) and descend 1,600m in a single exhilarating run — one of the great alpine descents in the world.",
    badge: "Bucket List",
    stats: [{ label: "Descent", value: "1,600m" }, { label: "Best Season", value: "Oct–Nov, Apr–May" }],
  },
  {
    title: "Pokhara Valley Ride",
    href: "/contact-us",
    image: "https://images.unsplash.com/photo-1573165706638-5e37e02c8d20?w=800",
    description: "Ride scenic trails around Pokhara lake, through Sarangkot village, and along the valley floor with Annapurna Massif views throughout.",
    stats: [{ label: "Duration", value: "1–3 Days" }, { label: "Difficulty", value: "Easy–Moderate" }],
  },
  {
    title: "Manaslu Restricted Circuit",
    href: "/contact-us",
    image: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800",
    description: "One of Nepal's most remote biking routes, requiring a restricted area permit. High altitude, remote villages, and pristine Himalayan scenery.",
    badge: "Remote",
    stats: [{ label: "Duration", value: "15–18 Days" }, { label: "Max Alt", value: "5,160m" }],
  },
];

export default async function MountainBikingPage() {
  const cms = await getPageContent("tours-biking");
  return (
    <RegionListingPage
      heroImage="https://images.unsplash.com/photo-1565073182887-6bcefbe225b1?w=1600"
      heroAlt="Mountain biking Nepal"
      eyebrow="Adventure Sports"
      heading="Mountain Biking"
      subheading="Nepal's mountain terrain creates some of the most challenging and rewarding mountain biking routes on the planet."
      intro="From high-altitude desert trails in Mustang to rooty forest single-tracks around Kathmandu, Nepal is a premier mountain biking destination. Bikes, helmets, and support vehicles are all included. All levels from intermediate to expert catered for."
      cards={cards}
      adminHeroImage={cms.heroImage}
      adminGallery={cms.galleryImages} adminHeading={cms.heading} adminSubheading={cms.subheading} adminIntro={cms.intro} adminSections={cms.customSections}
    />
  );
}
