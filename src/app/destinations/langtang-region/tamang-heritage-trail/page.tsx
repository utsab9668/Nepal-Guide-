import PlaceInfoPage from "@/components/shared/PlaceInfoPage";

export const metadata = {
  title: "Tamang Heritage Trail — Langtang Region",
  description:
    "The Tamang Heritage Trail is a cultural trekking route through traditional Tamang villages, ancient gompas, and homestays in the Langtang National Park buffer zone north of Kathmandu.",
};

export default function TamangHeritageTrailPage() {
  return (
    <PlaceInfoPage
      heroImage="https://images.unsplash.com/photo-1573165706638-5e37e02c8d20?w=1600"
      heroAlt="Tamang Heritage Trail — village gompa and prayer flags in Langtang buffer zone, Nepal"
      breadcrumb={[
        { label: "Destinations", href: "/destinations" },
        { label: "Langtang Region", href: "/destinations/langtang-region" },
      ]}
      name="Tamang Heritage Trail"
      tagline="Living Culture on a Himalayan Ridgeline"
      description="The Tamang Heritage Trail is a designated community-based trekking route in the buffer zone of Langtang National Park, looping through Tamang villages at 1,400–2,600m north of Kathmandu. Developed with the support of the International Centre for Integrated Mountain Development (ICIMOD), the route connects six core Tamang communities — Briddim, Gatlang, Tatopani, Nagthali, Goljung, and Chilime — where homestay accommodation is the norm and local guides lead the way."
      fullDescription="The Tamang people have lived in these valleys for centuries, maintaining Tibetan Buddhist traditions distinct from both the Sherpa culture of the Khumbu and the mainstream Nepali Hindu majority. Each village has its own gompa, often centuries old, and mani walls carved with the Om Mani Padme Hum mantra line the trails. The route passes through terraced farmland, rhododendron and oak forest, and viewpoints overlooking the Trishuli valley toward Ganesh Himal and Langtang. Hot springs at Tatopani offer a natural soak after a day's walking. The trail generates direct income for Tamang families through homestays, meals, and local guiding — making it one of Nepal's most community-beneficial trekking routes."
      stats={[
        { label: "Altitude Range", value: "1,400–2,600 m" },
        { label: "Best Season", value: "Oct–Nov, Mar–May" },
        { label: "From Kathmandu", value: "3–4 hrs drive to Syabrubesi/Gatlang" },
        { label: "Trek Duration", value: "5–7 Days" },
      ]}
      highlights={[
        "Authentic Tamang homestay accommodation — sleep, eat, and walk with local families",
        "Ancient village gompas and mani walls at Briddim, Gatlang, and Nagthali",
        "Natural hot springs (tatopani) for relaxation en route",
        "Ganesh Himal and Langtang range views from Nagthali ridge (2,194m)",
        "Direct community benefit: income goes to local Tamang families, not outside operators",
        "Quieter and less commercialised than the main Langtang Valley trail",
      ]}
      bestTime="March to May is particularly rewarding when rhododendron, magnolia, and wild orchid are in bloom on the lower ridges. October and November deliver stable skies and the clearest views toward Ganesh Himal and the Langtang range. The trail is feasible year-round at these altitudes; the monsoon makes the forest lush and waterfalls dramatic, though cloud reduces mountain views June to September."
      howToGet="Drive from Kathmandu to Syabrubesi or Gatlang — roughly 3–4 hours by private vehicle or 5–6 hours by local bus via the Trishuli highway. Most itineraries begin in Gatlang or Briddim and loop back to Syabrubesi or Chilime hydropower area. TIMS card and Langtang National Park buffer zone permit are required. Local guides arranged through community homestay organisations in Gatlang or Syabrubesi are strongly recommended."
      gallery={[
        "https://images.unsplash.com/photo-1573165706638-5e37e02c8d20?w=800",
        "https://images.unsplash.com/photo-1529444433747-6e63fd64b7c5?w=800",
        "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800",
        "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800",
        "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800",
        "https://images.unsplash.com/photo-1575728252059-db39e3f98f27?w=800",
      ]}
      relatedPackages={[
        {
          title: "Tamang Heritage Trail Trek",
          href: "/contact-us",
          duration: "7 Days",
          difficulty: "Easy–Moderate",
          price: "From $690",
          image:
            "https://images.unsplash.com/photo-1573165706638-5e37e02c8d20?w=400",
        },
        {
          title: "Langtang & Tamang Heritage Combined",
          href: "/contact-us",
          duration: "12 Days",
          difficulty: "Moderate",
          price: "From $1,090",
          image:
            "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400",
        },
      ]}
      relatedPlaces={[
        {
          title: "Langtang Valley",
          href: "/destinations/langtang-region/langtang-valley",
          image:
            "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800",
          description:
            "The glacier valley accessible from the same Syabrubesi trailhead.",
        },
        {
          title: "Helambu",
          href: "/destinations/langtang-region/helambu",
          image:
            "https://images.unsplash.com/photo-1529444433747-6e63fd64b7c5?w=800",
          description:
            "The Sherpa circuit south of Gosainkund, another cultural alternative.",
        },
        {
          title: "Gosainkund Lakes",
          href: "/destinations/langtang-region/gosainkund-lakes",
          image:
            "https://images.unsplash.com/photo-1575728252059-db39e3f98f27?w=800",
          description:
            "Sacred alpine lakes reachable from the same Dhunche trailhead.",
        },
      ]}
    />
  );
}
