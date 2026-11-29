import RegionListingPage from "@/components/shared/RegionListingPage";
import { getPageContent } from "@/lib/page-content";
export const dynamic = "force-dynamic";

export const metadata = {
  title: "Nepal Open Trekking Routes",
  description:
    "Trek freely on Nepal's open routes — no restricted area permits needed, but equally spectacular. Everest Base Camp, Annapurna Base Camp, Helambu, and more.",
};

const cards = [
  {
    title: "Everest Base Camp",
    href: "/contact-us",
    image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800",
    description:
      "Everest Base Camp is the world's most famous open trekking route, requiring only a standard TIMS card and Sagarmatha National Park entry permit. The 14-day classic itinerary from Lukla passes through Namche Bazaar, Tengboche Monastery, and Kala Patthar before reaching base camp at 5,364m.",
    badge: "World Famous",
    stats: "14 Days",
  },
  {
    title: "Annapurna Base Camp",
    href: "/contact-us",
    image: "https://images.unsplash.com/photo-1565073182887-6bcefbe225b1?w=800",
    description:
      "The Annapurna Base Camp trek is fully open and requires only an ACAP permit and TIMS card. The 13-day itinerary leads into the stunning Annapurna Sanctuary, a glacial bowl surrounded by ten peaks over 7,000m, with the trail passing through Gurung villages and rhododendron forests.",
    badge: "Open Route",
    stats: "13 Days",
  },
  {
    title: "Poon Hill",
    href: "/contact-us",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800",
    description:
      "The Poon Hill trek is Nepal's most accessible Himalayan viewpoint excursion, fully open and achievable in just five days from Pokhara. The sunrise panorama from Poon Hill's summit at 3,210m, encompassing Annapurna, Dhaulagiri, and Machapuchare, is one of the most photographed views in Nepal.",
    badge: "Best Short Trek",
    stats: "5 Days",
  },
  {
    title: "Helambu Circuit",
    href: "/contact-us",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800",
    description:
      "The Helambu Circuit is a fully open route winding through Sherpa and Tamang villages north of Kathmandu. It needs no restricted permits, reaches a maximum elevation of around 3,650m at Tharepati, and offers an authentic cultural trek easily completed in eight days from the capital.",
    stats: "8 Days",
  },
  {
    title: "Tamang Heritage Trail",
    href: "/contact-us",
    image: "https://images.unsplash.com/photo-1575728252059-db39e3f98f27?w=800",
    description:
      "The Tamang Heritage Trail in the Langtang region is a fully open community trekking route passing through traditional Tamang villages, ancient Buddhist monasteries, and community forests. It is one of Nepal's most culturally immersive short treks and requires no special permits beyond the standard entry fees.",
    badge: "Community Trek",
    stats: "8 Days",
  },
  {
    title: "Pikey Peak Trek",
    href: "/contact-us",
    image: "https://images.unsplash.com/photo-1529444433747-6e63fd64b7c5?w=800",
    description:
      "The Pikey Peak trek in the Solu-Khumbu region is a hidden gem praised by Sir Edmund Hillary for its Everest views and rarely visited by international trekkers. The open route reaches 4,065m with no restricted permits required, passing through traditional Sherpa and Rai villages well off the main tourist trail.",
    badge: "Hidden Gem",
    stats: "7 Days",
  },
];

export default async function OpenRoutesTrekkingPage() {
  const cms = await getPageContent("trekking-open-routes");
  return (
    <RegionListingPage
      heroImage="https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=1600"
      heroAlt="Open Trekking Routes Nepal"
      eyebrow="No Permit Required"
      heading="Open Trekking Routes"
      subheading="Trek freely on Nepal's open routes — no restricted area permits needed, but equally spectacular."
      cards={cards}
      adminHeroImage={cms.heroImage}
      adminGallery={cms.galleryImages} adminHeading={cms.heading} adminSubheading={cms.subheading} adminIntro={cms.intro} adminSections={cms.customSections}
    />
  );
}
