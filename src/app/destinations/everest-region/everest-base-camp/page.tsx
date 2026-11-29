import PlaceInfoPage from "@/components/shared/PlaceInfoPage";

export const metadata = {
  title: "Everest Base Camp — Everest Region",
  description:
    "Everest Base Camp at 5,364m is the most iconic trekking destination in the world — a sea of expedition tents beneath the Khumbu Icefall at the foot of the world's highest mountain.",
};

export default function EverestBaseCampPage() {
  return (
    <PlaceInfoPage
      heroImage="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1600"
      heroAlt="Everest Base Camp with expedition tents and the Khumbu Icefall, Nepal"
      breadcrumb={[
        { label: "Destinations", href: "/destinations" },
        { label: "Everest Region", href: "/destinations/everest-region" },
      ]}
      name="Everest Base Camp"
      tagline="Where Legends Begin"
      description="Everest Base Camp sits at 5,364m at the foot of the Khumbu Icefall on the south side of Mount Everest (8,849m). Every spring, it transforms into a small city of colourful expedition tents housing teams from around the world preparing for summit attempts. For trekkers, reaching this point is one of the great achievements in adventure travel — a 12–14 day journey through some of the most dramatic mountain scenery on Earth."
      fullDescription="The base camp itself is a rocky moraine at the edge of the Khumbu Glacier, and the views are dominated by the constantly shifting, groaning towers of the Khumbu Icefall — the first major obstacle for climbing teams. During expedition season (April–May), trekkers can observe summit preparations and speak with climbers. Outside climbing season, the camp is quieter but still stirring. Most trekkers combine base camp with a pre-dawn hike to Kala Patthar (5,644m) the following morning for the definitive Everest sunrise photograph."
      stats={[
        { label: "Altitude", value: "5,364 m" },
        { label: "Best Season", value: "Oct–Nov, Mar–May" },
        { label: "Trek from Lukla", value: "12–14 Days" },
        { label: "Trek from Namche", value: "5–6 Days" },
      ]}
      highlights={[
        "Standing at the foot of the world's highest mountain at 5,364m",
        "Watching expedition teams prepare for Everest summit attempts in spring",
        "The roaring, creaking Khumbu Icefall — one of mountaineering's most famous obstacles",
        "Yak caravans carrying expedition supplies along the classic base camp trail",
        "Iconic Everest panorama: the South Face, Nuptse Wall, and Lho La pass",
        "Gorak Shep village nearby — the last tea house settlement before base camp",
      ]}
      bestTime="October to November is the premier trekking window: clear skies, settled weather, and excellent visibility to base camp. March to May coincides with expedition season — base camp is at its most atmospheric with climbing teams in residence. December and January are cold at altitude (nights can drop to -20°C near base camp) but offer solitude and clear days. The monsoon (June–September) is generally unsuitable for high-altitude trekking."
      howToGet="Fly Kathmandu–Lukla (35 min), then trek northeast through Phakding, Namche Bazaar (acclimatise 2 nights), Tengboche, Dingboche, and Lobuche to reach Gorak Shep. From Gorak Shep it is a 2–3 hour walk across the glacier moraine to base camp. The total walking distance from Lukla to base camp is roughly 65 km. Helicopter return from Gorak Shep to Lukla or Kathmandu is a popular option for those short on time."
      gallery={[
        "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800",
        "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800",
        "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800",
        "https://images.unsplash.com/photo-1575728252059-db39e3f98f27?w=800",
        "https://images.unsplash.com/photo-1529444433747-6e63fd64b7c5?w=800",
        "https://images.unsplash.com/photo-1573165706638-5e37e02c8d20?w=800",
      ]}
      altitudeProfile={[
        { day: 1, label: "Kathmandu", altitude: 1400 },
        { day: 2, label: "Phakding", altitude: 2610 },
        { day: 3, label: "Namche", altitude: 3440 },
        { day: 4, label: "Namche (rest)", altitude: 3440 },
        { day: 5, label: "Tengboche", altitude: 3867 },
        { day: 6, label: "Dingboche", altitude: 4410 },
        { day: 7, label: "Dingboche (rest)", altitude: 4410 },
        { day: 8, label: "Lobuche", altitude: 4940 },
        { day: 9, label: "Gorak Shep", altitude: 5164 },
        { day: 9, label: "EBC", altitude: 5364 },
        { day: 10, label: "Kala Patthar", altitude: 5545 },
        { day: 10, label: "Pheriche", altitude: 4240 },
        { day: 11, label: "Namche", altitude: 3440 },
        { day: 12, label: "Lukla", altitude: 2840 },
        { day: 13, label: "Kathmandu", altitude: 1400 },
      ]}
      mapEmbedUrl="https://maps.google.com/maps?q=Everest+Base+Camp+Nepal&z=11&output=embed"
      relatedPackages={[
        {
          title: "Everest Base Camp Classic Trek",
          href: "/contact-us",
          duration: "14 Days",
          difficulty: "Challenging",
          price: "From $1,490",
          image:
            "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400",
        },
        {
          title: "Everest Base Camp Helicopter Return",
          href: "/contact-us",
          duration: "12 Days",
          difficulty: "Challenging",
          price: "From $1,890",
          image:
            "https://images.unsplash.com/photo-1575728252059-db39e3f98f27?w=400",
        },
      ]}
      relatedPlaces={[
        {
          title: "Kala Patthar",
          href: "/destinations/everest-region/kala-patthar",
          image:
            "https://images.unsplash.com/photo-1575728252059-db39e3f98f27?w=800",
          description:
            "The best sunrise viewpoint for Everest's south face, reached the same day as base camp.",
        },
        {
          title: "Tengboche Monastery",
          href: "/destinations/everest-region/tengboche-monastery",
          image:
            "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800",
          description:
            "The spiritual heart of the Khumbu, passed on the classic base camp trail.",
        },
        {
          title: "Namche Bazaar",
          href: "/destinations/everest-region/namche-bazaar",
          image:
            "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800",
          description:
            "The Sherpa capital and essential acclimatisation stop at 3,440m.",
        },
      ]}
    />
  );
}
