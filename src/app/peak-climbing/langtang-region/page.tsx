import RegionListingPage from "@/components/shared/RegionListingPage";
import { getPageContent } from "@/lib/page-content";
import { LANGTANG_PEAKS } from "@/lib/langtang-peaks";
export const dynamic = "force-dynamic";

export const metadata = {
  title: "Langtang Region Peak Climbing",
  description: "Climb Yala Peak, Naya Kanga, Gangchempo and more in the Langtang region — only 5–6 hours from Kathmandu. Full itineraries, altitude charts and Google maps.",
};

const cards = LANGTANG_PEAKS.map((p) => ({
  title: p.title, href: `/peak-climbing/langtang-region/${p.slug}`, image: p.heroImage, description: p.tagline, badge: p.badge,
  stats: [{ label: "Duration", value: p.stats[0].value }, { label: "Max Altitude", value: p.stats[1].value }, { label: "From", value: p.price }],
}));

export default async function LangtangPeakClimbingPage() {
  const cms = await getPageContent("peak-climbing-langtang");
  return (
    <RegionListingPage
      heroImage="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1600&q=80&auto=format&fit=crop"
      heroAlt="Langtang Region Peaks"
      eyebrow="Valley of Glaciers"
      heading="Langtang Region Peak Climbing"
      subheading="Yala Peak, Naya Kanga and Gangchempo — close to Kathmandu, far from the crowds."
      intro="The Langtang region offers some of Nepal's most accessible high-altitude summits — just 5–6 hours by road from Kathmandu. From the beginner-friendly Yala Peak and Tsergo Ri to the technical Naya Kanga and the demanding Gangchempo ice ridges, every peak listed below opens to a full itinerary, altitude profile chart, Google route map, fixed departures, includes/excludes, useful info and FAQ."
      cards={cards}
      adminHeroImage={cms.heroImage} adminGallery={cms.galleryImages} adminHeading={cms.heading} adminSubheading={cms.subheading} adminIntro={cms.intro} adminSections={cms.customSections}
    />
  );
}
