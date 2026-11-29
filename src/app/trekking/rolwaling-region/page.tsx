import RegionListingPage from "@/components/shared/RegionListingPage";
import { getPageContent } from "@/lib/page-content";
import { ROLWALING_TREKS } from "@/lib/rolwaling-treks";
export const dynamic = "force-dynamic";

export const metadata = {
  title: "Rolwaling Region Trekking",
  description: "Trek the Rolwaling Valley, cross the Tashi Lapcha to the Khumbu, or visit Tsho Rolpa glacial lake. Full itineraries, altitude charts and Google maps.",
};

const cards = ROLWALING_TREKS.map((t) => ({
  title: t.title, href: `/trekking/rolwaling-region/${t.slug}`, image: t.heroImage, description: t.tagline, badge: t.badge,
  stats: [{ label: "Duration", value: t.stats[0].value }, { label: "Max Altitude", value: t.stats[1].value }, { label: "From", value: t.price }],
}));

export default async function RolwalingRegionTrekkingPage() {
  const cms = await getPageContent("trekking-rolwaling");
  return (
    <RegionListingPage
      heroImage="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1600&q=80&auto=format&fit=crop"
      heroAlt="Rolwaling Region Treks"
      eyebrow="Wild Himalaya"
      heading="Rolwaling Region Treks"
      subheading="One of Nepal's wildest valleys — Rolwaling, Tashi Lapcha, Tsho Rolpa and the Khumbu traverse."
      intro="The Rolwaling region sees fewer visitors than any major trekking area in Nepal, yet delivers extraordinary scenery, Gauri Shankar views and the legendary Tashi Lapcha pass crossing. Every trip opens to a full itinerary, altitude profile chart, Google route map, fixed departures, includes/excludes, useful info and FAQ."
      cards={cards}
      adminHeroImage={cms.heroImage} adminGallery={cms.galleryImages} adminHeading={cms.heading} adminSubheading={cms.subheading} adminIntro={cms.intro} adminSections={cms.customSections}
    />
  );
}
