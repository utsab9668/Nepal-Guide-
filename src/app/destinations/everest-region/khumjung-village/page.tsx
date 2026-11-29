import PlaceInfoPage from "@/components/shared/PlaceInfoPage";

export const metadata = {
  title: "Khumjung Village — Everest Region",
  description:
    "Khumjung is an authentic Sherpa village at 3,790m above Namche Bazaar, famous for the Hillary School, a reputed yeti scalp, and unobstructed views of the sacred peak Khumbila.",
};

export default function KhumjungVillagePage() {
  return (
    <PlaceInfoPage
      heroImage="https://images.unsplash.com/photo-1573165706638-5e37e02c8d20?w=1600"
      heroAlt="Khumjung Village with Khumbila peak above, Khumbu Nepal"
      breadcrumb={[
        { label: "Destinations", href: "/destinations" },
        { label: "Everest Region", href: "/destinations/everest-region" },
      ]}
      name="Khumjung Village"
      tagline="Heart of Sherpa Culture"
      description="Khumjung sits at 3,790m on a broad, sunny plateau above Namche Bazaar, sheltered beneath the sacred peak of Khumbila (5,765m). It is one of the most traditional and least commercialised Sherpa villages in the Khumbu, with stone houses, potato fields, and chortens lining its lanes. The village was transformed in 1961 when Sir Edmund Hillary built the first school here — the Hillary School — which continues to educate Sherpa children today."
      fullDescription="The village's small gompa (monastery) houses what is claimed to be a yeti scalp — a domed, rust-coloured relic that has been examined by scientists and remained unexplained. Khumjung is an easy half-day side trip from Namche and is often combined with the nearby village of Khunde, which has the Khunde Hospital, also built by Hillary's Himalayan Trust. The plateau offers sweeping views across the Khumbu to Kongde Ri and, on clear days, glimpses of Thamserku and Kangtega."
      stats={[
        { label: "Altitude", value: "3,790 m" },
        { label: "Best Season", value: "Oct–Nov, Mar–May" },
        { label: "From Namche", value: "1–2 Hours" },
        { label: "Khumbila Peak", value: "5,765 m (sacred)" },
      ]}
      highlights={[
        "Hillary School — built in 1961 by Sir Edmund Hillary, still operating today",
        "Village gompa housing a reputed yeti scalp examined but unexplained by science",
        "Panoramic views of Khumbila, Thamserku, Kangtega, and Kongde Ri",
        "Traditional Sherpa stone houses, potato terraces, and carved mani walls",
        "Khunde Hospital nearby — a Himalayan Trust legacy providing healthcare to the Khumbu",
        "Quiet alternative to Namche, offering authentic village life away from trekking traffic",
      ]}
      bestTime="October to November and March to May are both excellent, with clear mountain views and pleasant daytime temperatures. The village is particularly atmospheric during Losar (Tibetan New Year, usually February) when houses are decorated and village celebrations are held. The plateau is exposed to wind in winter but the views on clear days are exceptional year-round."
      howToGet="From Namche Bazaar, the trail climbs a ridge behind the town via the Everest View Hotel path and continues northwest to Khumjung — roughly one to two hours of pleasant uphill walking. The route passes through Syangboche airstrip and continues across the plateau. It is easily done as a half-day acclimatisation walk on your rest day in Namche, and can be extended to loop through Khunde village and back."
      gallery={[
        "https://images.unsplash.com/photo-1573165706638-5e37e02c8d20?w=800",
        "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800",
        "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800",
        "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800",
        "https://images.unsplash.com/photo-1575728252059-db39e3f98f27?w=800",
        "https://images.unsplash.com/photo-1529444433747-6e63fd64b7c5?w=800",
      ]}
      altitudeProfile={[
        { day: 1, label: "Kathmandu", altitude: 1400 },
        { day: 2, label: "Phakding", altitude: 2610 },
        { day: 3, label: "Namche", altitude: 3440 },
        { day: 4, label: "Khumjung", altitude: 3790 },
      ]}
      mapEmbedUrl="https://maps.google.com/maps?q=Khumjung+Village+Nepal&z=14&output=embed"
      relatedPackages={[
        {
          title: "Everest Panorama Trek",
          href: "/contact-us",
          duration: "10 Days",
          difficulty: "Moderate",
          price: "From $1,190",
          image:
            "https://images.unsplash.com/photo-1573165706638-5e37e02c8d20?w=400",
        },
        {
          title: "Everest Base Camp Classic Trek",
          href: "/contact-us",
          duration: "14 Days",
          difficulty: "Challenging",
          price: "From $1,490",
          image:
            "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=400",
        },
      ]}
      relatedPlaces={[
        {
          title: "Namche Bazaar",
          href: "/destinations/everest-region/namche-bazaar",
          image:
            "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800",
          description:
            "The bustling Sherpa capital at 3,440m, just an hour below Khumjung.",
        },
        {
          title: "Tengboche Monastery",
          href: "/destinations/everest-region/tengboche-monastery",
          image:
            "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800",
          description:
            "The most famous monastery in the Khumbu, a day's walk further up the valley.",
        },
        {
          title: "Everest Base Camp",
          href: "/destinations/everest-region/everest-base-camp",
          image:
            "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800",
          description:
            "The ultimate goal for most Khumbu trekkers, reached after several more days on the trail.",
        },
      ]}
    />
  );
}
