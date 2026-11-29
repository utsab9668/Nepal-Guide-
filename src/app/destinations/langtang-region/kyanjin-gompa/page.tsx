import PlaceInfoPage from "@/components/shared/PlaceInfoPage";

export const metadata = {
  title: "Kyanjin Gompa — Langtang Region",
  description:
    "Kyanjin Gompa at 3,870m is the spiritual and trekking centre of the Langtang Valley — an ancient monastery surrounded by yak pastures and glaciers, and the base for high-altitude day hikes above 5,000m.",
};

export default function KyanjinGompaPage() {
  return (
    <PlaceInfoPage
      heroImage="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1600"
      heroAlt="Kyanjin Gompa monastery with Langtang glaciers above, Nepal"
      breadcrumb={[
        { label: "Destinations", href: "/destinations" },
        { label: "Langtang Region", href: "/destinations/langtang-region" },
      ]}
      name="Kyanjin Gompa"
      tagline="Monastery at the Roof of the Valley"
      description="Kyanjin Gompa sits at 3,870m at the upper end of the Langtang Valley, flanked by the glaciers of Langtang Lirung (7,227m), Langtang II, and Yala Peak. The gompa — an ancient Buddhist monastery maintained by monks from the Tamang community — gives the settlement its name and remains the most spiritually active site in the valley. Its small yak-cheese factory produces a distinctive local cheese sold in teahouses throughout the region."
      fullDescription="Kyanjin is the classic base for two or three nights of exploration at high altitude. The standard day hike ascends the moraine above the settlement to Kyanjin Ri (4,773m) for a panoramic view over the entire valley to peaks lining the Tibetan border. More ambitious trekkers push to Tsergo Ri (4,984m) on a full-day ascent, with views extending to Shisha Pangma (8,027m) in Tibet on clear days. A second popular day hike follows the glacier snout toward the Lirung Glacier viewpoint. The monastery itself is small but beautiful, with ancient thangkas and butter lamp shrines inside the main hall."
      stats={[
        { label: "Altitude", value: "3,870 m" },
        { label: "Best Season", value: "Oct–Nov, Mar–May" },
        { label: "From Langtang Village", value: "3–4 Hours" },
        { label: "Kyanjin Ri", value: "4,773 m (day hike)" },
      ]}
      highlights={[
        "Ancient monastery with active monks, butter lamp shrines, and traditional thangka paintings",
        "Kyanjin Ri (4,773m) day hike with bird's-eye view down the full Langtang Valley",
        "Tsergo Ri (4,984m) full-day hike with views to Shisha Pangma in Tibet",
        "Local yak-cheese factory — the only high-altitude cheese factory in Nepal",
        "Lirung Glacier viewpoint walk, reaching the snout of the Langtang Lirung glacier",
        "Yak herding on the high kharkas (summer pastures) above the settlement",
      ]}
      bestTime="October and November are prime: the glacier and surrounding peaks are clear, the air is cold and bright, and the monastery is typically active. March and April are excellent for the rhododendron forests on the approach below Langtang Village. At 3,870m, nights are cold even in summer (sub-zero from November), so bring a quality sleeping bag. The valley receives modest monsoon rainfall compared to lower Nepal, so June–September is passable but views are often cloud-covered."
      howToGet="Drive from Kathmandu to Syabrubesi (7–8 hours), then trek via Bamboo, Lama Hotel, Riverside, and Langtang Village to reach Kyanjin Gompa — typically 3 days of walking from Syabrubesi. The trail is well-maintained and teahouses are available throughout. Langtang National Park permit and TIMS card are required; buy them at Dhunche checkpoint or in Kathmandu before departure."
      gallery={[
        "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800",
        "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800",
        "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800",
        "https://images.unsplash.com/photo-1575728252059-db39e3f98f27?w=800",
        "https://images.unsplash.com/photo-1529444433747-6e63fd64b7c5?w=800",
        "https://images.unsplash.com/photo-1573165706638-5e37e02c8d20?w=800",
      ]}
      relatedPackages={[
        {
          title: "Langtang Valley Trek",
          href: "/contact-us",
          duration: "10 Days",
          difficulty: "Moderate",
          price: "From $990",
          image:
            "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=400",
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
          title: "Langtang Valley",
          href: "/destinations/langtang-region/langtang-valley",
          image:
            "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800",
          description:
            "The glacier-carved valley leading up to Kyanjin from Syabrubesi.",
        },
        {
          title: "Tsergo Ri",
          href: "/destinations/langtang-region/tsergo-ri",
          image:
            "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800",
          description:
            "The high 4,984m viewpoint above Kyanjin, a full-day hike from the gompa.",
        },
        {
          title: "Gosainkund Lakes",
          href: "/destinations/langtang-region/gosainkund-lakes",
          image:
            "https://images.unsplash.com/photo-1575728252059-db39e3f98f27?w=800",
          description:
            "Sacred alpine lakes reachable via the Lauribina La ridge south of Kyanjin.",
        },
      ]}
    />
  );
}
