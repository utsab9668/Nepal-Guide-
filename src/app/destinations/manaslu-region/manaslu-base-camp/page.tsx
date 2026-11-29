import PlaceInfoPage from "@/components/shared/PlaceInfoPage";

export const metadata = {
  title: "Manaslu Base Camp — Manaslu Region",
  description:
    "Manaslu Base Camp at 4,800m sits beneath the northeast face of Manaslu (8,163m) — the world's eighth highest mountain — in a remote glaciated valley accessible from Samagaon village.",
};

export default function ManasluBaseCampPage() {
  return (
    <PlaceInfoPage
      heroImage="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1600"
      heroAlt="Manaslu Base Camp with Manaslu northeast face and glacier, Nepal"
      breadcrumb={[
        { label: "Destinations", href: "/destinations" },
        { label: "Manaslu Region", href: "/destinations/manaslu-region" },
      ]}
      name="Manaslu Base Camp"
      tagline="Beneath the Eighth Highest Mountain"
      description="Manaslu Base Camp sits at approximately 4,800m on the northeastern flank of Manaslu (8,163m) — the world's eighth highest mountain — in a broad glacial valley above Samagaon village (3,580m). The camp looks directly up the northeast face and East Pillar of Manaslu, with the Manaslu Glacier sprawling below and Ngadi Chuli (7,871m) and Himalchuli (7,893m) flanking the view on either side. It is visited as a two-day extension from Samagaon on the Manaslu Circuit."
      fullDescription="The approach from Samagaon takes around four to five hours, climbing through alpine meadows, moraine, and boulder fields above the treeline. Base camp itself is a wide moraine flat used by commercial expeditions each autumn (Sept–Oct) and spring (April–May). The northeast face of Manaslu towers overhead in a wall of ice and mixed ground that led to some of mountaineering history's most dramatic events — Manaslu saw deadly avalanche disasters in 1972 (15 fatalities) and 1974, and remained one of the last 8,000m peaks to be regularly climbed commercially. At base camp, expedition tents and prayer flag lines recall this history. The return to Samagaon is the same day, making it a two-day round trip from the village."
      stats={[
        { label: "Altitude", value: "4,800 m" },
        { label: "Best Season", value: "Oct–Nov, Mar–May" },
        { label: "From Samagaon", value: "4–5 Hours (one way)" },
        { label: "Manaslu Summit", value: "8,163 m (8th highest)" },
      ]}
      highlights={[
        "Direct view of Manaslu's northeast face (8,163m) — the eighth highest mountain on Earth",
        "Manaslu Glacier and East Pillar route used by modern climbing expeditions",
        "Surrounding peaks: Ngadi Chuli (7,871m) and Himalchuli (7,893m) in the same view",
        "Expedition tents in season (Sept–Oct and Apr–May) bringing mountaineering atmosphere to the camp",
        "Alpine meadows and pristine high-altitude flora on the approach above Samagaon",
        "One of the least-visited base camps on any 8,000m peak — a genuinely remote experience",
      ]}
      bestTime="October is the best month for clear skies and stable weather; expedition season peaks in September–October, so base camp is active and the northeast face is free of monsoon snowfall. April and May are excellent for the spring expedition season. The base camp approach trail can be snow-covered from November onward, requiring care on the moraine. The Manaslu Circuit restricted permit covers the base camp approach from Samagaon."
      howToGet="Drive from Kathmandu to Soti Khola (6–8 hours) and trek the Manaslu Circuit via the Buri Gandaki valley to Samagaon — approximately 10–11 days from Soti Khola. From Samagaon, the base camp trail departs northwest up the valley behind the village, crossing the river and ascending the moraine. The standard itinerary allocates two nights in Samagaon (one for acclimatisation, one for the base camp hike). The Manaslu Conservation Area Permit (MCAP) and Restricted Area Permit cover the base camp approach."
      gallery={[
        "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800",
        "https://images.unsplash.com/photo-1529444433747-6e63fd64b7c5?w=800",
        "https://images.unsplash.com/photo-1575728252059-db39e3f98f27?w=800",
        "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800",
        "https://images.unsplash.com/photo-1573165706638-5e37e02c8d20?w=800",
        "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800",
      ]}
      relatedPackages={[
        {
          title: "Manaslu Circuit with Base Camp",
          href: "/contact-us",
          duration: "18 Days",
          difficulty: "Strenuous",
          price: "From $1,990",
          image:
            "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=400",
        },
        {
          title: "Manaslu Circuit Trek",
          href: "/contact-us",
          duration: "16 Days",
          difficulty: "Strenuous",
          price: "From $1,790",
          image:
            "https://images.unsplash.com/photo-1529444433747-6e63fd64b7c5?w=400",
        },
      ]}
      relatedPlaces={[
        {
          title: "Manaslu Circuit",
          href: "/destinations/manaslu-region/manaslu-circuit",
          image:
            "https://images.unsplash.com/photo-1529444433747-6e63fd64b7c5?w=800",
          description:
            "The full wilderness loop that includes Samagaon and the base camp approach.",
        },
        {
          title: "Larkya La Pass",
          href: "/destinations/manaslu-region/larkya-la-pass",
          image:
            "https://images.unsplash.com/photo-1575728252059-db39e3f98f27?w=800",
          description:
            "The 5,160m glacier crossing reached the day after leaving Samagaon.",
        },
        {
          title: "Tsum Valley",
          href: "/destinations/manaslu-region/tsum-valley",
          image:
            "https://images.unsplash.com/photo-1573165706638-5e37e02c8d20?w=800",
          description:
            "The hidden sacred valley accessible as an extension from the lower Buri Gandaki.",
        },
      ]}
    />
  );
}
