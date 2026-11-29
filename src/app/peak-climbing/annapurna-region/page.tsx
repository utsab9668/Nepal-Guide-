import RegionListingPage from "@/components/shared/RegionListingPage";
import { getPageContent } from "@/lib/page-content";
import { ANNAPURNA_PEAKS } from "@/lib/annapurna-peaks";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Annapurna Region Peak Climbing",
  description:
    "Climb Mardi Himal, Chulu East & Far East, Chulu Far West, Tharpu Chuli, Singu Chuli and Pisang Peak in the Annapurna region. Expert-guided expeditions with full itineraries, altitude charts and Google maps.",
};

const cards = ANNAPURNA_PEAKS.map((p) => ({
  title: p.title,
  href: `/peak-climbing/annapurna-region/${p.slug}`,
  image: p.heroImage,
  description: p.tagline,
  badge: p.badge,
  stats: [
    { label: "Duration", value: p.stats[0].value },
    { label: "Max Altitude", value: p.stats[1].value },
    { label: "From", value: p.price },
  ],
}));

export default async function AnnapurnaRegionPeakClimbingPage() {
  const cms = await getPageContent("peak-climbing-annapurna");
  return (
    <RegionListingPage
      heroImage="https://images.unsplash.com/photo-1565073182887-6bcefbe225b1?w=1600&q=80&auto=format&fit=crop"
      heroAlt="Annapurna Region Peaks"
      eyebrow="High Altitude"
      heading="Annapurna Region Peak Climbing"
      subheading="Mardi Himal, Chulu East & West, Tharpu Chuli, Singu Chuli and Pisang Peak — a full range of technical and trekking peaks."
      intro="The Annapurna region offers the most varied peak-climbing in Nepal: beginner-friendly summits inside the Annapurna Sanctuary, high glacier objectives above Manang on the classic circuit, and the intimate Mardi Himal ridge above Pokhara. Open any peak below to see its highlights, day-by-day itinerary, what's included and excluded, fixed departure dates, useful info, FAQs, a Google route map and an altitude profile chart."
      cards={cards}
      adminHeroImage={cms.heroImage}
      adminGallery={cms.galleryImages}
      adminHeading={cms.heading}
      adminSubheading={cms.subheading}
      adminIntro={cms.intro}
      adminSections={cms.customSections}
    />
  );
}
