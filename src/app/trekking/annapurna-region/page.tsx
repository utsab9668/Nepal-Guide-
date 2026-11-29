import RegionListingPage from "@/components/shared/RegionListingPage";
import { getPageContent } from "@/lib/page-content";
import { ANNAPURNA_TREKS } from "@/lib/annapurna-treks";
export const dynamic = "force-dynamic";

export const metadata = {
  title: "Annapurna Region Trekking",
  description: "Trek the Annapurna Circuit, Annapurna Base Camp, Mardi Himal, Poon Hill and Khopra Ridge. Full itineraries, altitude charts and Google maps for every trip.",
};

const cards = ANNAPURNA_TREKS.map((t) => ({
  title: t.title, href: `/trekking/annapurna-region/${t.slug}`, image: t.heroImage, description: t.tagline, badge: t.badge,
  stats: [{ label: "Duration", value: t.stats[0].value }, { label: "Max Altitude", value: t.stats[1].value }, { label: "From", value: t.price }],
}));

export default async function AnnapurnaRegionTrekkingPage() {
  const cms = await getPageContent("trekking-annapurna");
  return (
    <RegionListingPage
      heroImage="https://images.unsplash.com/photo-1565073182887-6bcefbe225b1?w=1600&q=80&auto=format&fit=crop"
      heroAlt="Annapurna Region Treks"
      eyebrow="Iconic Himalayan"
      heading="Annapurna Region Treks"
      subheading="Annapurna Circuit, Annapurna Base Camp, Mardi Himal, Poon Hill and Khopra Ridge — Nepal's most popular trekking region."
      intro="From the classic Annapurna Circuit and the sanctuary at ABC to the quiet Mardi Himal ridge and the community Khopra Danda lodge — every Annapurna trek below opens to a full day-by-day itinerary, altitude profile chart, Google route map, fixed departures, includes/excludes, useful info and FAQ."
      cards={cards}
      adminHeroImage={cms.heroImage} adminGallery={cms.galleryImages} adminHeading={cms.heading} adminSubheading={cms.subheading} adminIntro={cms.intro} adminSections={cms.customSections}
    />
  );
}
