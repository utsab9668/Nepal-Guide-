import RegionListingPage from "@/components/shared/RegionListingPage";
import { EVEREST_PEAKS } from "@/lib/everest-peaks";

export const metadata = {
  title: "Everest Region Peak Climbing",
  description:
    "Climb Island Peak, Lobuche East, Mera Peak and Nirekha Peak in the shadow of the world's highest mountain. Expert-guided peak climbing expeditions in the Everest region of Nepal.",
};

const cards = EVEREST_PEAKS.map((p) => ({
  title: p.title,
  href: `/peak-climbing/everest-region/${p.slug}`,
  image: p.heroImage,
  description: p.tagline,
  badge: p.badge,
  stats: [
    { label: "Duration", value: p.stats[0].value },
    { label: "Max Altitude", value: p.stats[1].value },
    { label: "From", value: p.price },
  ],
}));

export default function EverestRegionPeakClimbingPage() {
  return (
    <RegionListingPage
      heroImage="https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=1600&q=80&auto=format&fit=crop"
      heroAlt="Everest Region Peaks"
      eyebrow="High Altitude"
      heading="Everest Region Peak Climbing"
      subheading="Island Peak, Lobuche East, Mera Peak and Nirekha in the shadow of the world's highest mountain — each with full itinerary, fixed departures, route map and altitude chart."
      intro="The Everest region holds the most coveted trekking peaks in the Himalaya. From the classic Island Peak and the technical Lobuche East to Mera Peak — the highest trekking peak in Nepal at 6,476m — and the remote Nirekha, our expeditions combine proper acclimatization, expert climbing Sherpa support and complete, transparent itineraries. Choose a single peak, combine two or three in one grand traverse, or reach Mera by the wild Arun Valley. Open any climb below to see its highlights, day-by-day itinerary, what's included and excluded, fixed departure dates, useful information, FAQs, a Google route map and an altitude profile chart."
      cards={cards}
    />
  );
}
