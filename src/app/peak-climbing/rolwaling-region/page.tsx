import RegionListingPage from "@/components/shared/RegionListingPage";
import { getPageContent } from "@/lib/page-content";
import { ROLWALING_PEAKS } from "@/lib/rolwaling-peaks";
export const dynamic = "force-dynamic";

export const metadata = {
  title: "Rolwaling Region Peak Climbing",
  description: "Climb Pachermo, Ramdung Go, Dragkar Go and cross the Tashi Lapcha in Nepal's most wild and remote peak climbing region. Full itineraries, altitude charts and Google maps.",
};

const cards = ROLWALING_PEAKS.map((p) => ({
  title: p.title, href: `/peak-climbing/rolwaling-region/${p.slug}`, image: p.heroImage, description: p.tagline, badge: p.badge,
  stats: [{ label: "Duration", value: p.stats[0].value }, { label: "Max Altitude", value: p.stats[1].value }, { label: "From", value: p.price }],
}));

export default async function RolwalingPeakClimbingPage() {
  const cms = await getPageContent("peak-climbing-rolwaling");
  return (
    <RegionListingPage
      heroImage="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1600&q=80&auto=format&fit=crop"
      heroAlt="Rolwaling Region Peaks"
      eyebrow="Remote & Wild"
      heading="Rolwaling Region Peak Climbing"
      subheading="Pachermo, Ramdung Go, Dragkar Go and the legendary Tashi Lapcha pass — Nepal's wildest valley."
      intro="The Rolwaling region sees only a fraction of the visitors that the Everest and Annapurna regions attract, yet it delivers extraordinary climbing — from the accessible Yalung Ri and Ramdung Go to the technical Pachermo ridge and the challenging Dragkar Go glacier. Every peak opens to a full itinerary, altitude profile chart, Google route map, fixed departures, includes/excludes, useful info and FAQ."
      cards={cards}
      adminHeroImage={cms.heroImage} adminGallery={cms.galleryImages} adminHeading={cms.heading} adminSubheading={cms.subheading} adminIntro={cms.intro} adminSections={cms.customSections}
    />
  );
}
