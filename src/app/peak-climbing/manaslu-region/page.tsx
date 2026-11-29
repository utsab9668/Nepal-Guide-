import RegionListingPage from "@/components/shared/RegionListingPage";
import { getPageContent } from "@/lib/page-content";
import { MANASLU_PEAKS } from "@/lib/manaslu-peaks";
export const dynamic = "force-dynamic";

export const metadata = {
  title: "Manaslu Region Peak Climbing",
  description: "Climb Himlung Himal, Phungi, Serang Himal, Ngadi Chuli and Manaslu in Nepal's most remote peak climbing region. Full itineraries, altitude charts and Google maps.",
};

const cards = MANASLU_PEAKS.map((p) => ({
  title: p.title, href: `/peak-climbing/manaslu-region/${p.slug}`, image: p.heroImage, description: p.tagline, badge: p.badge,
  stats: [{ label: "Duration", value: p.stats[0].value }, { label: "Max Altitude", value: p.stats[1].value }, { label: "From", value: p.price }],
}));

export default async function ManasluPeakClimbingPage() {
  const cms = await getPageContent("peak-climbing-manaslu");
  return (
    <RegionListingPage
      heroImage="https://images.unsplash.com/photo-1529444433747-6e63fd64b7c5?w=1600&q=80&auto=format&fit=crop"
      heroAlt="Manaslu Region Peaks"
      eyebrow="Remote Summits"
      heading="Manaslu Region Peak Climbing"
      subheading="From the accessible Phungi to the mighty Manaslu — remote, restricted and spectacular."
      intro="The Manaslu region ranges from circuit trekking peaks like Phungi (6,538m) to the high-altitude Himlung Himal (7,126m) via the remote Nar-Phu valley, all the way to the eighth highest mountain on Earth. Every peak listed below opens to a full day-by-day itinerary, altitude profile chart, Google route map, fixed departures, includes/excludes, useful info and FAQ."
      cards={cards}
      adminHeroImage={cms.heroImage} adminGallery={cms.galleryImages} adminHeading={cms.heading} adminSubheading={cms.subheading} adminIntro={cms.intro} adminSections={cms.customSections}
    />
  );
}
