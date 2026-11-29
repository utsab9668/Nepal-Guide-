import PlaceInfoPage from "@/components/shared/PlaceInfoPage";

export const metadata = {
  title: "Annapurna Base Camp — Annapurna Region",
  description:
    "Annapurna Base Camp at 4,130m is set within the Annapurna Sanctuary — a glacial amphitheatre ringed by twelve summits over 6,000m, including Annapurna I, the world's tenth highest mountain.",
};

export default function AnnapurnaBaseCampPage() {
  return (
    <PlaceInfoPage
      heroImage="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1600"
      heroAlt="Annapurna Base Camp in the glacial amphitheatre of the Annapurna Sanctuary, Nepal"
      breadcrumb={[
        { label: "Destinations", href: "/destinations" },
        { label: "Annapurna Region", href: "/destinations/annapurna-region" },
      ]}
      name="Annapurna Base Camp"
      tagline="Inside the Annapurna Sanctuary"
      description="Annapurna Base Camp (4,130m) lies deep inside the Annapurna Sanctuary — a high glacial basin ringed on all sides by peaks, accessed through a narrow gorge that opens dramatically into the amphitheatre. The camp sits beneath Annapurna I (8,091m), the world's tenth highest mountain and historically one of the most dangerous 8,000m peaks, surrounded by Hiunchuli, Annapurna South, Gangapurna, and Glacier Dome."
      fullDescription="The trek to ABC is one of the most varied in Nepal, climbing through the subtropical rhododendron and bamboo forests of the Modi Khola valley before emerging into a world of glaciers and hanging seracs. At base camp, the sensation of being enclosed by an amphitheatre of towering mountains is overwhelming — entirely different from the open ridge and valley views on most other treks. Sunrise from camp, when the first light touches the South Face of Annapurna I and spreads across the ice walls, is unforgettable. The classic route ascends via Ghandruk, Chhomrong, Dovan, and Deurali."
      stats={[
        { label: "Altitude", value: "4,130 m" },
        { label: "Best Season", value: "Oct–Nov, Mar–May" },
        { label: "Trek Duration", value: "10–12 Days" },
        { label: "From Pokhara", value: "10–12 Days round trip" },
      ]}
      highlights={[
        "360° glacial amphitheatre ringed by twelve summits over 6,000m",
        "Direct view of Annapurna I's South Face (8,091m) from base camp",
        "Dramatic bamboo and rhododendron forest section through the Modi Khola gorge",
        "Machhapuchhre (6,993m) — the sacred unclimbed Fishtail Peak towering above camp",
        "Sunrise alpenglow across the full Annapurna massif from base camp",
        "Chhomrong — the last permanent village with hot showers and a natural checkpoint",
      ]}
      bestTime="October and November are the gold standard: monsoon streams have cleared, skies are deep blue, and the sanctuary is free of snow below base camp. March and April bring rhododendrons in bloom on the lower trail and reasonable summit views, though cloud can build in afternoons. Avoid June through September when the gorge receives heavy monsoon rainfall and avalanche risk increases on the upper trail."
      howToGet="Start from Pokhara by driving to Nayapul or Kimche (1.5–2 hours). The standard route ascends via Tikhedhunga, Ulleri, Ghorepani, Tadapani, and Chhomrong before entering the sanctuary through Dovan and Deurali. Permits required: TIMS card, ACAP permit, and a Modi Khola Conservation entry fee. The trail is well-signed and teahouses are available every 1–2 hours except on the final approach to base camp."
      gallery={[
        "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800",
        "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800",
        "https://images.unsplash.com/photo-1565073182887-6bcefbe225b1?w=800",
        "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800",
        "https://images.unsplash.com/photo-1529444433747-6e63fd64b7c5?w=800",
        "https://images.unsplash.com/photo-1573165706638-5e37e02c8d20?w=800",
      ]}
      relatedPackages={[
        {
          title: "Annapurna Base Camp Trek",
          href: "/contact-us",
          duration: "12 Days",
          difficulty: "Moderate",
          price: "From $1,190",
          image:
            "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400",
        },
        {
          title: "Annapurna Base Camp via Poon Hill",
          href: "/contact-us",
          duration: "14 Days",
          difficulty: "Moderate–Challenging",
          price: "From $1,290",
          image:
            "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=400",
        },
      ]}
      relatedPlaces={[
        {
          title: "Poon Hill",
          href: "/destinations/annapurna-region/poon-hill",
          image:
            "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800",
          description:
            "The classic Annapurna sunrise viewpoint, often combined with the ABC route.",
        },
        {
          title: "Pokhara",
          href: "/destinations/annapurna-region/pokhara",
          image:
            "https://images.unsplash.com/photo-1565073182887-6bcefbe225b1?w=800",
          description:
            "The lakeside city that serves as the gateway for all Annapurna treks.",
        },
        {
          title: "Manang Valley",
          href: "/destinations/annapurna-region/manang-valley",
          image:
            "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800",
          description:
            "The acclimatisation hub on the Annapurna Circuit, north of the main range.",
        },
      ]}
    />
  );
}
