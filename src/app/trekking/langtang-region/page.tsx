import RegionListingPage from "@/components/shared/RegionListingPage";
import { getPageContent } from "@/lib/page-content";
import { LANGTANG_TREKS } from "@/lib/langtang-treks";
export const dynamic = "force-dynamic";

export const metadata = {
  title: "Langtang Region Trekking",
  description: "Trek the Langtang Valley, Gosainkund, Helambu and the Tamang Heritage Trail — close to Kathmandu, far from the crowds. Full itineraries, altitude charts and Google maps.",
};

const cards = LANGTANG_TREKS.map((t) => ({
  title: t.title, href: `/trekking/langtang-region/${t.slug}`, image: t.heroImage, description: t.tagline, badge: t.badge,
  stats: [{ label: "Duration", value: t.stats[0].value }, { label: "Max Altitude", value: t.stats[1].value }, { label: "From", value: t.price }],
}));

export default async function LangtangRegionTrekkingPage() {
  const cms = await getPageContent("trekking-langtang");
  return (
    <RegionListingPage
      heroImage="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1600&q=80&auto=format&fit=crop"
      heroAlt="Langtang Region Treks"
      eyebrow="Valley of Glaciers"
      heading="Langtang Region Treks"
      subheading="Close to Kathmandu yet deeply remote — Langtang, Helambu, Gosainkund and the Tamang Heritage Trail."
      intro="Only 5–6 hours by road from Kathmandu, the Langtang region offers dramatic glacial valleys, sacred alpine lakes, traditional Tamang and Sherpa culture and virtually no crowds. Every trek below opens to a full itinerary, altitude profile chart, Google route map, fixed departures, includes/excludes, useful info and FAQ."
      cards={cards}
      adminHeroImage={cms.heroImage} adminGallery={cms.galleryImages} adminHeading={cms.heading} adminSubheading={cms.subheading} adminIntro={cms.intro} adminSections={cms.customSections}
    />
  );
}
