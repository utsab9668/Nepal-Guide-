import PlaceInfoPage from "@/components/shared/PlaceInfoPage";

export const metadata = {
  title: "Gokyo Lakes — Everest Region",
  description:
    "The Gokyo Lakes are a chain of brilliant turquoise glacial lakes at 4,700–5,000m in the Khumbu, with Gokyo Ri offering some of the finest panoramic Everest views in Nepal.",
};

export default function GokyoLakesPage() {
  return (
    <PlaceInfoPage
      heroImage="https://images.unsplash.com/photo-1529444433747-6e63fd64b7c5?w=1600"
      heroAlt="Gokyo Lakes — turquoise glacial lakes in the Khumbu, Nepal"
      breadcrumb={[
        { label: "Destinations", href: "/destinations" },
        { label: "Everest Region", href: "/destinations/everest-region" },
      ]}
      name="Gokyo Lakes"
      tagline="Turquoise Jewels of the Khumbu"
      description="The Gokyo Lakes are a series of six glacial lakes strung along the Ngozumpa Glacier — the longest glacier in Nepal — at altitudes between 4,700m and 5,000m. Their startling turquoise colour, created by glacial meltwater carrying fine rock flour, makes them among the most scenic destinations in the entire Himalayas. The third lake, at 4,750m beside Gokyo village, is the most visited."
      fullDescription="Directly above the village rises Gokyo Ri (5,357m), a relatively straightforward climb of two to three hours that rewards with one of the broadest panoramas in the Khumbu — four 8,000m peaks visible at once: Everest, Lhotse, Makalu, and Cho Oyu. Many experienced trekkers argue these views surpass those from Kala Patthar. Gokyo can be reached via the classic Gokyo Valley route and combined with the Everest Base Camp trail by crossing the Cho La Pass (5,420m) for the renowned Everest Three Passes circuit."
      stats={[
        { label: "Altitude", value: "4,750 m" },
        { label: "Best Season", value: "Oct–Nov, Mar–May" },
        { label: "Trek from Namche", value: "3–4 Days" },
        { label: "Gokyo Ri Summit", value: "5,357 m" },
      ]}
      highlights={[
        "Six vivid turquoise glacial lakes along the Ngozumpa Glacier, Nepal's longest glacier",
        "Gokyo Ri (5,357m) — four 8,000m peaks visible from one viewpoint: Everest, Lhotse, Makalu, Cho Oyu",
        "Quiet alternative to the crowded EBC trail, with far fewer trekkers",
        "Ngozumpa Glacier exploration via the fifth lake trail",
        "Cho La Pass (5,420m) crossing to link with the Everest Base Camp route",
        "Renjo La Pass (5,360m) approach for a spectacular panoramic descent to Gokyo",
      ]}
      bestTime="October to November is the classic window: the lakes shimmer in autumn light and Gokyo Ri delivers crystal-clear views of all four 8,000m peaks. March and April are also excellent, with rhododendron forests in bloom on the lower approaches and long, clear afternoons. The monsoon closes the trail effectively from June to September, when the Cho La and Renjo La passes become dangerous."
      howToGet="From Namche Bazaar, the trail follows the Bhote Koshi valley northwest through Dole, Machhermo, and Phortse Tenga to reach Gokyo village. The route takes three to four days from Namche and is a quieter alternative to the main EBC trail. The Gokyo route is also accessed from the Renjo La (from Thame) or the Cho La (from the EBC side). All approaches require a Sagarmatha National Park permit and a TIMS card."
      gallery={[
        "https://images.unsplash.com/photo-1529444433747-6e63fd64b7c5?w=800",
        "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800",
        "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800",
        "https://images.unsplash.com/photo-1575728252059-db39e3f98f27?w=800",
        "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800",
        "https://images.unsplash.com/photo-1573165706638-5e37e02c8d20?w=800",
      ]}
      altitudeProfile={[
        { day: 1, label: "Kathmandu", altitude: 1400 },
        { day: 2, label: "Phakding", altitude: 2610 },
        { day: 3, label: "Namche", altitude: 3440 },
        { day: 4, label: "Namche (rest)", altitude: 3440 },
        { day: 5, label: "Dole", altitude: 4040 },
        { day: 6, label: "Machhermo", altitude: 4470 },
        { day: 7, label: "Gokyo", altitude: 4790 },
        { day: 8, label: "Gokyo Ri", altitude: 5357 },
      ]}
      mapEmbedUrl="https://maps.google.com/maps?q=Gokyo+Lakes+Nepal&z=12&output=embed"
      relatedPackages={[
        {
          title: "Gokyo Lakes & Ri Trek",
          href: "/contact-us",
          duration: "14 Days",
          difficulty: "Challenging",
          price: "From $1,390",
          image:
            "https://images.unsplash.com/photo-1529444433747-6e63fd64b7c5?w=400",
        },
        {
          title: "Everest Three Passes Trek",
          href: "/contact-us",
          duration: "20 Days",
          difficulty: "Strenuous",
          price: "From $1,890",
          image:
            "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400",
        },
      ]}
      relatedPlaces={[
        {
          title: "Kala Patthar",
          href: "/destinations/everest-region/kala-patthar",
          image:
            "https://images.unsplash.com/photo-1575728252059-db39e3f98f27?w=800",
          description:
            "The rival Everest sunrise viewpoint at 5,644m, reached via the Cho La Pass.",
        },
        {
          title: "Everest Base Camp",
          href: "/destinations/everest-region/everest-base-camp",
          image:
            "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800",
          description:
            "The legendary base camp linked to Gokyo via the classic Three Passes route.",
        },
        {
          title: "Namche Bazaar",
          href: "/destinations/everest-region/namche-bazaar",
          image:
            "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800",
          description:
            "The Sherpa capital and acclimatisation hub at the trailhead of both routes.",
        },
      ]}
    />
  );
}
