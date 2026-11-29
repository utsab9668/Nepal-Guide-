import PlaceInfoPage from "@/components/shared/PlaceInfoPage";

export const metadata = {
  title: "Manang Valley — Annapurna Region",
  description:
    "Manang Valley at 3,519m is the key acclimatisation stop on the Annapurna Circuit, a dramatic high-altitude valley of Tibetan Buddhist culture, apple orchards, and towering glacier-capped peaks.",
};

export default function ManangValleyPage() {
  return (
    <PlaceInfoPage
      heroImage="https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=1600"
      heroAlt="Manang Valley with glaciated Annapurna peaks, Annapurna Circuit Nepal"
      breadcrumb={[
        { label: "Destinations", href: "/destinations" },
        { label: "Annapurna Region", href: "/destinations/annapurna-region" },
      ]}
      name="Manang Valley"
      tagline="High Altitude Heart of the Circuit"
      description="Manang Valley sits at 3,519m in the rain shadow north of the Annapurna massif, creating a landscape that feels distinctly Tibetan — flat-roofed stone houses, prayer flags strung between peaks, and an arid, windswept terrain in stark contrast to the subtropical forests of the valley's southern approaches. The main village of Manang is the standard two-night acclimatisation stop on the classic Annapurna Circuit, and one of the most atmospheric high-altitude villages in Nepal."
      fullDescription="At Manang the Himalayan Rescue Association runs a high-altitude clinic staffed by volunteer doctors during trekking season — a vital facility for the thousands who pass through each year. Acclimatisation hikes from Manang include the Praken Gompa viewpoint (4,000m), Ice Lake (4,620m), and Khangsar village with views of the Gangapurna and Tilicho Lakes. The valley is flanked by Gangapurna (7,455m) and Chulu East (6,584m), and the distinctive tower of Paungda Danda (the Rock Ridge) overlooks the valley from the south. Manang itself has a surprising range of lodges, bakeries, and even a cinema screen for storm-bound trekkers."
      stats={[
        { label: "Altitude", value: "3,519 m" },
        { label: "Best Season", value: "Oct–Nov, Mar–May" },
        { label: "Trek Duration", value: "Annapurna Circuit 15–18 Days" },
        { label: "To Thorong La", value: "2 Days from Manang" },
      ]}
      highlights={[
        "Essential 2-night acclimatisation stop before the 5,416m Thorong La Pass",
        "Himalayan Rescue Association high-altitude clinic with daily altitude lectures",
        "Gangapurna Glacier lake below the village — a vivid turquoise glacial pool",
        "Ice Lake day hike (4,620m) with Annapurna III, Gangapurna, and Tilicho Peak views",
        "Traditional flat-roofed Tibetan-style architecture and active gompas",
        "Apple orchards and locally produced apple brandy — a Circuit institution",
      ]}
      bestTime="October to November and March to May are both excellent. Manang sits in the rain shadow of the Annapurna range, so it receives far less monsoon rainfall than southern Nepal — the valley is sometimes accessible even in summer for experienced trekkers. However, Thorong La Pass, the route's crux, can close with heavy snowfall from December through February, making spring and autumn the safest windows."
      howToGet="The Annapurna Circuit is typically begun in Besisahar (from Pokhara or Kathmandu by bus or jeep). A jeep road now reaches Manang directly, though many trekkers walk the full route from Chame for the best experience. The classic walking route from Besisahar to Manang takes 7–9 days via Chame, Pisang, and Humde. ACAP permit and TIMS card are required."
      gallery={[
        "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800",
        "https://images.unsplash.com/photo-1529444433747-6e63fd64b7c5?w=800",
        "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800",
        "https://images.unsplash.com/photo-1565073182887-6bcefbe225b1?w=800",
        "https://images.unsplash.com/photo-1573165706638-5e37e02c8d20?w=800",
        "https://images.unsplash.com/photo-1575728252059-db39e3f98f27?w=800",
      ]}
      relatedPackages={[
        {
          title: "Annapurna Circuit Trek",
          href: "/contact-us",
          duration: "18 Days",
          difficulty: "Challenging",
          price: "From $1,490",
          image:
            "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=400",
        },
        {
          title: "Annapurna Circuit with Tilicho Lake",
          href: "/contact-us",
          duration: "20 Days",
          difficulty: "Challenging",
          price: "From $1,690",
          image:
            "https://images.unsplash.com/photo-1529444433747-6e63fd64b7c5?w=400",
        },
      ]}
      relatedPlaces={[
        {
          title: "Jomsom & Muktinath",
          href: "/destinations/annapurna-region/jomsom-muktinath",
          image:
            "https://images.unsplash.com/photo-1573165706638-5e37e02c8d20?w=800",
          description:
            "The sacred Muktinath temple and Jomsom town, reached after Thorong La from Manang.",
        },
        {
          title: "Mustang",
          href: "/destinations/annapurna-region/mustang",
          image:
            "https://images.unsplash.com/photo-1529444433747-6e63fd64b7c5?w=800",
          description:
            "The Forbidden Kingdom to the north of Manang, accessible from Jomsom.",
        },
        {
          title: "Poon Hill",
          href: "/destinations/annapurna-region/poon-hill",
          image:
            "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800",
          description:
            "The famous Annapurna sunrise viewpoint passed on the southern section of the Circuit.",
        },
      ]}
    />
  );
}
