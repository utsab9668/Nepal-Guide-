import PlaceInfoPage from "@/components/shared/PlaceInfoPage";

export const metadata = {
  title: "Langtang Valley — Langtang Region",
  description:
    "Langtang Valley — the Valley of Glaciers — rises above 5,000m in Langtang National Park, offering pristine Himalayan scenery, Tamang culture, and Langtang Lirung (7,227m) on the horizon.",
};

export default function LangtangValleyPage() {
  return (
    <PlaceInfoPage
      heroImage="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1600"
      heroAlt="Langtang Valley with Langtang Lirung glacier, Nepal"
      breadcrumb={[
        { label: "Destinations", href: "/destinations" },
        { label: "Langtang Region", href: "/destinations/langtang-region" },
      ]}
      name="Langtang Valley"
      tagline="The Valley of Glaciers"
      description="Langtang Valley cuts into Langtang National Park — Nepal's fourth largest — immediately north of Kathmandu, making it the closest major Himalayan trekking area to the capital. The valley earns its sobriquet 'Valley of Glaciers' from the river of ice flowing off Langtang Lirung (7,227m) and Langtang II that descends toward the valley floor. The route passes through dense temperate forest, Tamang villages of stone and slate, yak pastures, and high alpine meadows to reach the settlement of Langtang Village (3,430m) and beyond to Kyanjin Gompa (3,870m)."
      fullDescription="In April 2015, a devastating avalanche triggered by the Gorkha earthquake buried the original Langtang Village, killing around 310 people including many trekkers and villagers. The community rebuilt with tremendous resilience, and the valley is fully open to trekkers today. Visiting is also an act of support for the Tamang families who rebuilt their livelihoods. The Tamang people are the dominant culture here — Tibetan-Buddhist in faith with a distinctive language and architectural style evident in carved wooden doorways and carved mani stones. Beyond Kyanjin, day hikes reach Tsergo Ri (4,984m) and several glacial viewpoints above 5,000m."
      stats={[
        { label: "Valley Altitude", value: "3,430–5,000 m+" },
        { label: "Best Season", value: "Oct–Nov, Mar–May" },
        { label: "From Kathmandu", value: "7–8 hrs drive to Syabrubesi" },
        { label: "Trek Duration", value: "7–10 Days" },
      ]}
      highlights={[
        "Langtang Lirung (7,227m) glacier and icefalls dominating the head of the valley",
        "Rich Tamang Buddhist culture — carved mani walls, prayer flags, and working gompas",
        "Langtang National Park wildlife: red panda, Himalayan tahr, snow leopard (rarely seen), and over 250 bird species",
        "High alpine meadows (kharka) used as yak summer pastures above Kyanjin",
        "Closest major Himalayan trek to Kathmandu — a full Himalayan experience without long travel days",
        "Rebuilding communities: an opportunity to support Tamang families affected by the 2015 earthquake",
      ]}
      bestTime="October to November is optimal: post-monsoon clarity reveals the full Langtang Lirung glacier, the forest rhododendrons are golden, and the trail is dry. March and April bring rhododendron blooms on the lower approaches and excellent spring light. The monsoon (June–September) brings heavy rain but lush green forest; the valley is trekked year-round by experienced visitors. December to February is cold but clear and crowd-free."
      howToGet="Drive from Kathmandu to Syabrubesi (Dhunche area), roughly 7–8 hours by local bus or 5–6 hours by private vehicle via the Trishuli valley. Langtang National Park begins at Dhunche; buy a park entry permit and TIMS card here. From Syabrubesi the trail ascends through Bamboo, Lama Hotel, and Riverside to reach Langtang village, taking 2–3 days of walking."
      gallery={[
        "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800",
        "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800",
        "https://images.unsplash.com/photo-1575728252059-db39e3f98f27?w=800",
        "https://images.unsplash.com/photo-1529444433747-6e63fd64b7c5?w=800",
        "https://images.unsplash.com/photo-1573165706638-5e37e02c8d20?w=800",
        "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800",
      ]}
      relatedPackages={[
        {
          title: "Langtang Valley Trek",
          href: "/contact-us",
          duration: "10 Days",
          difficulty: "Moderate",
          price: "From $990",
          image:
            "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400",
        },
        {
          title: "Langtang, Gosainkund & Helambu Trek",
          href: "/contact-us",
          duration: "14 Days",
          difficulty: "Moderate–Challenging",
          price: "From $1,190",
          image:
            "https://images.unsplash.com/photo-1575728252059-db39e3f98f27?w=400",
        },
      ]}
      relatedPlaces={[
        {
          title: "Kyanjin Gompa",
          href: "/destinations/langtang-region/kyanjin-gompa",
          image:
            "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800",
          description:
            "The ancient monastery at the valley head, base for high-altitude day hikes.",
        },
        {
          title: "Tsergo Ri",
          href: "/destinations/langtang-region/tsergo-ri",
          image:
            "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800",
          description:
            "High viewpoint at 4,984m above Kyanjin with panoramic Langtang views.",
        },
        {
          title: "Gosainkund Lakes",
          href: "/destinations/langtang-region/gosainkund-lakes",
          image:
            "https://images.unsplash.com/photo-1575728252059-db39e3f98f27?w=800",
          description:
            "Sacred alpine lakes reachable via a high ridge crossing from Langtang.",
        },
      ]}
    />
  );
}
