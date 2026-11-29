import RegionListingPage from "@/components/shared/RegionListingPage";
import { DHAULAGIRI_PEAKS } from "@/lib/dhaulagiri-peaks";

export const metadata = {
  title: "Dhaulagiri Region Peak Climbing | Nepal Treks",
  description:
    "Climb in the shadow of Dhaulagiri I (8,167m) — remote, wild and spectacular. Dhampus Peak climbing in the Myagdi district of Nepal.",
};

const cards = DHAULAGIRI_PEAKS.map((p) => ({
  title: p.title,
  href: `/peak-climbing/dhaulagiri-region/${p.slug}`,
  image: p.heroImage,
  description: p.tagline,
  badge: p.badge,
  stats: [
    { label: "Duration", value: p.stats[0].value },
    { label: "Max Altitude", value: p.stats[1].value },
    { label: "From", value: p.price },
  ],
}));

export default function DhaulagiriPeakClimbingPage() {
  return (
    <RegionListingPage
      heroImage="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1600&q=80&auto=format&fit=crop"
      heroAlt="Dhaulagiri region Nepal"
      eyebrow="Wild & Remote"
      heading="Dhaulagiri Region Peak Climbing"
      subheading="In the shadow of the world's seventh-highest mountain — remote wilderness climbing in Myagdi district."
      intro="The Dhaulagiri region remains one of Nepal's least-visited trekking corridors, offering extraordinary climbing in the shadow of Dhaulagiri I (8,167m). Dhampus Peak (6,012m) in the Myagdi district is the principal accessible trekking peak here — a moderate glacier and snow ascent in a genuinely wild setting, with Dhaulagiri's massive north face as a constant backdrop. Open any peak below to see its full day-by-day itinerary, altitude profile chart, Google route map, fixed departures, includes/excludes, useful info and FAQ."
      cards={cards}
    />
  );
}
