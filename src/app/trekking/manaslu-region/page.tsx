import RegionListingPage from "@/components/shared/RegionListingPage";
import { getPageContent } from "@/lib/page-content";
import { MANASLU_TREKS } from "@/lib/manaslu-treks";
export const dynamic = "force-dynamic";

export const metadata = {
  title: "Manaslu Region Trekking",
  description: "Trek the Manaslu Circuit, Tsum Valley and Manaslu Base Camp — Nepal's greatest wilderness trek with a restricted area permit. Full itineraries, altitude charts and Google maps.",
};

const cards = MANASLU_TREKS.map((t) => ({
  title: t.title, href: `/trekking/manaslu-region/${t.slug}`, image: t.heroImage, description: t.tagline, badge: t.badge,
  stats: [{ label: "Duration", value: t.stats[0].value }, { label: "Max Altitude", value: t.stats[1].value }, { label: "From", value: t.price }],
}));

export default async function ManasluRegionTrekkingPage() {
  const cms = await getPageContent("trekking-manaslu");
  return (
    <RegionListingPage
      heroImage="https://images.unsplash.com/photo-1529444433747-6e63fd64b7c5?w=1600&q=80&auto=format&fit=crop"
      heroAlt="Manaslu Region Treks"
      eyebrow="Restricted & Remote"
      heading="Manaslu Region Treks"
      subheading="The Manaslu Circuit, Tsum Valley and Manaslu Base Camp — Nepal's greatest wilderness trek."
      intro="The Manaslu region is Nepal's best-kept trekking secret — the eighth highest mountain, Tibetan-influenced villages rarely seen by outsiders, the sacred Tsum Valley and one of the finest high passes in the Himalaya at 5,160m. Every trip opens to a full itinerary, altitude profile chart, Google route map, fixed departures, includes/excludes, useful info and FAQ."
      cards={cards}
      adminHeroImage={cms.heroImage} adminGallery={cms.galleryImages} adminHeading={cms.heading} adminSubheading={cms.subheading} adminIntro={cms.intro} adminSections={cms.customSections}
    />
  );
}
