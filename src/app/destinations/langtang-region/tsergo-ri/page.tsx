import PlaceInfoPage from "@/components/shared/PlaceInfoPage";

export const metadata = {
  title: "Tsergo Ri — Langtang Region",
  description:
    "Tsergo Ri at 4,984m is the highest viewpoint accessible from Kyanjin Gompa in the Langtang Valley, with a panoramic 360° vista stretching from Shisha Pangma in Tibet to peaks across the Jugal Himal.",
};

export default function TsergoRiPage() {
  return (
    <PlaceInfoPage
      heroImage="https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=1600"
      heroAlt="View from Tsergo Ri over the Langtang Valley with glaciers and Tibetan peaks"
      breadcrumb={[
        { label: "Destinations", href: "/destinations" },
        { label: "Langtang Region", href: "/destinations/langtang-region" },
      ]}
      name="Tsergo Ri"
      tagline="The High Viewpoint Above Langtang"
      description="Tsergo Ri (4,984m) is the highest peak most trekkers ascend in the Langtang Valley, reached on a full-day hike from Kyanjin Gompa (3,870m). The climb gains more than 1,100m of vertical across alpine meadows, moraine ridges, and rocky slopes to deliver one of the broadest panoramas in the Langtang region — Langtang Lirung (7,227m), Langtang II, Yala Peak, and on clear days Shisha Pangma (8,027m) in Tibet are all visible from the summit."
      fullDescription="The route from Kyanjin begins with a gradual ascent across the valley floor before climbing steeply northeast along a ridge system above the main glacier. The upper section is on loose scree and gravel, with no technical climbing required but demanding fitness at altitude. The summit offers a 360° view that encompasses the full Langtang Valley, the Tibetan plateau to the north, the Jugal Himal to the east, and the Ganesh Himal group to the west. Many trekkers add this as a second day hike after Kyanjin Ri (4,773m), which provides good acclimatisation for the longer push to Tsergo Ri the following day."
      stats={[
        { label: "Altitude", value: "4,984 m" },
        { label: "Best Season", value: "Oct–Nov, Mar–May" },
        { label: "From Kyanjin Gompa", value: "5–7 Hours round trip" },
        { label: "Elevation Gain", value: "~1,100 m" },
      ]}
      highlights={[
        "360° panorama: Langtang Lirung (7,227m), Shisha Pangma (8,027m), Yala Peak, and the Jugal Himal",
        "Highest summit accessible from the Langtang Valley without technical climbing",
        "Bird's-eye view of the full Langtang glacier system below",
        "Tibetan plateau visible to the north across the Nepal–Tibet border ridge",
        "Spectacular sunrise and cloud-inversion views when valley is in cloud",
        "Natural sequel to Kyanjin Ri — the two-day viewpoint combination from Kyanjin Gompa",
      ]}
      bestTime="October and November provide the clearest air and finest panoramic views, particularly of Shisha Pangma and the Tibetan peaks, which can be obscured by haze in warmer months. March and April are excellent, with snow on the upper slopes adding to the drama. A very early start (5–6 am from Kyanjin) is essential to reach the summit before afternoon cloud builds. The trail is not safe with fresh snow without crampons; check conditions locally before departing."
      howToGet="Drive from Kathmandu to Syabrubesi (7–8 hours) and trek via Bamboo, Lama Hotel, Riverside, Langtang Village, and Mundu to reach Kyanjin Gompa (3 days). From Kyanjin, the Tsergo Ri trail begins by crossing the valley toward the northeast moraine — ask your guide or teahouse host for the current best route to the summit. No special permit beyond the standard Langtang National Park and TIMS cards is required."
      gallery={[
        "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800",
        "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800",
        "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800",
        "https://images.unsplash.com/photo-1575728252059-db39e3f98f27?w=800",
        "https://images.unsplash.com/photo-1529444433747-6e63fd64b7c5?w=800",
        "https://images.unsplash.com/photo-1573165706638-5e37e02c8d20?w=800",
      ]}
      relatedPackages={[
        {
          title: "Langtang Valley Trek with Tsergo Ri",
          href: "/contact-us",
          duration: "11 Days",
          difficulty: "Moderate–Challenging",
          price: "From $1,090",
          image:
            "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=400",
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
            "The ancient monastery at the base of Tsergo Ri — the overnight base for the ascent.",
        },
        {
          title: "Langtang Valley",
          href: "/destinations/langtang-region/langtang-valley",
          image:
            "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800",
          description:
            "The glacier valley spread out far below the Tsergo Ri summit.",
        },
        {
          title: "Gosainkund Lakes",
          href: "/destinations/langtang-region/gosainkund-lakes",
          image:
            "https://images.unsplash.com/photo-1575728252059-db39e3f98f27?w=800",
          description:
            "Sacred alpine lakes reachable via the Lauribina La on the return from Langtang.",
        },
      ]}
    />
  );
}
