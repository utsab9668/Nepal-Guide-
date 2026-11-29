import RegionListingPage from "@/components/shared/RegionListingPage";
import { EVEREST_TREKS } from "@/lib/everest-treks";

export const metadata = {
  title: "Everest Region Trekking",
  description:
    "Trek to Everest Base Camp, Gokyo Lakes, and cross the Three Passes in the world's most iconic trekking region. Expert-guided treks in the Khumbu, Nepal.",
};

const cards = EVEREST_TREKS.map((t) => ({
  title: t.title,
  href: `/trekking/everest-region/${t.slug}`,
  image: t.heroImage,
  description: t.tagline,
  badge: t.badge,
  stats: [
    { label: "Duration", value: t.stats[0].value },
    { label: "Max Altitude", value: t.stats[1].value },
    { label: "From", value: t.price },
  ],
}));

export default function EverestRegionTrekkingPage() {
  return (
    <RegionListingPage
      heroImage="https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=1600&q=80&auto=format&fit=crop"
      heroAlt="Everest Region Treks"
      eyebrow="Classic Routes"
      heading="Everest Region Treks"
      subheading="Everest Base Camp, Gokyo Lakes, Three Passes — the world's most iconic trekking region."
      intro="Choose your Khumbu adventure: the classic EBC route, the quieter Gokyo Lakes valley, the epic Three Passes circuit or the historic Jiri approach. Every trip includes a full day-by-day itinerary, altitude profile chart, Google route map, fixed departure dates, includes/excludes, useful info and FAQ — open any trek below to see the full details."
      cards={cards}
    />
  );
}
