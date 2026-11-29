import PlaceInfoPage from "@/components/shared/PlaceInfoPage";

export const metadata = {
  title: "Jomsom & Muktinath — Annapurna Region",
  description:
    "Jomsom and Muktinath sit in the dramatic Kali Gandaki gorge — the world's deepest valley — combining a desert mountain town with one of Nepal's most sacred Hindu and Buddhist pilgrimage sites.",
};

export default function JomsomMuktinathPage() {
  return (
    <PlaceInfoPage
      heroImage="https://images.unsplash.com/photo-1573165706638-5e37e02c8d20?w=1600"
      heroAlt="Muktinath temple complex with Dhaulagiri and Nilgiri peaks, Mustang Nepal"
      breadcrumb={[
        { label: "Destinations", href: "/destinations" },
        { label: "Annapurna Region", href: "/destinations/annapurna-region" },
      ]}
      name="Jomsom & Muktinath"
      tagline="Pilgrimage in the World's Deepest Gorge"
      description="Jomsom (2,715m) is the main town in the Mustang district, sitting on the wind-blasted floor of the Kali Gandaki valley — the world's deepest gorge, carved between the 8,000m massifs of Dhaulagiri and Annapurna. A short jeep ride or day's walk north leads to Muktinath (3,800m), one of the holiest sites in Hinduism and Tibetan Buddhism alike — a remarkable sanctuary where both faiths converge at a cluster of natural gas flame springs and 108 sacred water spouts."
      fullDescription="Muktinath temple is dedicated to Vishnu (Mukti Dhama) and attracts tens of thousands of Hindu pilgrims annually, particularly from India, who brave the high altitude to bathe in its cold sacred springs. For Tibetan Buddhists, it is the site of Chumig Gyatsa — 108 water springs representing the 108 volumes of the Kangyur. The area is visually spectacular: Nilgiri (7,061m) towers directly above Jomsom, Dhaulagiri's south face dominates the western horizon, and fossilised ammonites (shaligrams) are found in the river bed below — sacred stones venerated by Hindus as natural representations of Vishnu. The afternoon winds in the Kali Gandaki gorge are among the strongest in the world."
      stats={[
        { label: "Jomsom Altitude", value: "2,715 m" },
        { label: "Muktinath Altitude", value: "3,800 m" },
        { label: "Best Season", value: "Oct–Nov, Mar–May" },
        { label: "From Pokhara", value: "25-min flight" },
      ]}
      highlights={[
        "Muktinath — sacred to both Hindus and Buddhists, with 108 water spouts and eternal flame springs",
        "Kali Gandaki gorge — the world's deepest valley between Dhaulagiri (8,167m) and Annapurna (8,091m)",
        "Shaligram fossils in the Kali Gandaki river bed — sacred ammonites venerated as Vishnu symbols",
        "Nilgiri (7,061m) towering directly over Jomsom — one of Nepal's most dramatic mountain walls",
        "Gateway to Upper Mustang and the Forbidden Kingdom of Lo Manthang",
        "Classic Annapurna Circuit finish point, now also accessible by jeep road from Beni",
      ]}
      bestTime="October to November provides the clearest views of Dhaulagiri and Nilgiri and the most settled weather for high passes. March to May is excellent, with Muktinath receiving many Hindu pilgrims around Baisakh (April–May) and the landscape dry but vivid. The Kali Gandaki gorge is accessible year-round by road or flight, but afternoon winds can reach 60 km/h any time, so plan an early morning start for Muktinath. The gorge receives very little monsoon rain due to its rain-shadow position."
      howToGet="The fastest approach is a 25-minute Tara Air or Summit Air flight from Pokhara to Jomsom Airport. Alternatively, a jeep road runs from Beni (Pokhara direction) up the Kali Gandaki valley to Jomsom and onward to Muktinath. Muktinath is a further 18 km north of Jomsom by jeep (1 hour) or a half-day walk. During the Annapurna Circuit, trekkers descend over Thorong La (5,416m) from Manang to reach Muktinath."
      gallery={[
        "https://images.unsplash.com/photo-1573165706638-5e37e02c8d20?w=800",
        "https://images.unsplash.com/photo-1529444433747-6e63fd64b7c5?w=800",
        "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800",
        "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800",
        "https://images.unsplash.com/photo-1565073182887-6bcefbe225b1?w=800",
        "https://images.unsplash.com/photo-1575728252059-db39e3f98f27?w=800",
      ]}
      relatedPackages={[
        {
          title: "Jomsom Muktinath Trek",
          href: "/contact-us",
          duration: "9 Days",
          difficulty: "Easy–Moderate",
          price: "From $890",
          image:
            "https://images.unsplash.com/photo-1573165706638-5e37e02c8d20?w=400",
        },
        {
          title: "Annapurna Circuit Trek",
          href: "/contact-us",
          duration: "18 Days",
          difficulty: "Challenging",
          price: "From $1,490",
          image:
            "https://images.unsplash.com/photo-1529444433747-6e63fd64b7c5?w=400",
        },
      ]}
      relatedPlaces={[
        {
          title: "Mustang",
          href: "/destinations/annapurna-region/mustang",
          image:
            "https://images.unsplash.com/photo-1529444433747-6e63fd64b7c5?w=800",
          description:
            "The Forbidden Kingdom begins just north of Jomsom at Kagbeni.",
        },
        {
          title: "Manang Valley",
          href: "/destinations/annapurna-region/manang-valley",
          image:
            "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800",
          description:
            "The acclimatisation stop on the other side of Thorong La from Muktinath.",
        },
        {
          title: "Pokhara",
          href: "/destinations/annapurna-region/pokhara",
          image:
            "https://images.unsplash.com/photo-1565073182887-6bcefbe225b1?w=800",
          description:
            "The lakeside city and regional hub with direct 25-minute flights to Jomsom.",
        },
      ]}
    />
  );
}
