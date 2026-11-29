import PlaceInfoPage from "@/components/shared/PlaceInfoPage";

export const metadata = {
  title: "Poon Hill — Annapurna Region",
  description:
    "Poon Hill at 3,210m is the most popular sunrise viewpoint in Nepal, offering a 360° panorama of Dhaulagiri, Annapurna South, Hiunchuli, Machhapuchhre, and the entire Annapurna range.",
};

export default function PoonHillPage() {
  return (
    <PlaceInfoPage
      heroImage="https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1600"
      heroAlt="Sunrise from Poon Hill with Annapurna and Dhaulagiri panorama, Nepal"
      breadcrumb={[
        { label: "Destinations", href: "/destinations" },
        { label: "Annapurna Region", href: "/destinations/annapurna-region" },
      ]}
      name="Poon Hill"
      tagline="Nepal's Most Famous Sunrise"
      description="Poon Hill (3,210m) is a grassy hilltop viewpoint above Ghorepani village in the Annapurna foothills, famous for its pre-dawn pilgrimage of trekkers who climb by torch-light to watch the sun rise over the Annapurna massif. The panorama stretches from Dhaulagiri I (8,167m) in the west to Manaslu in the northeast, with Annapurna South, Hiunchuli, Annapurna I, and the distinctive shark-fin of Machhapuchhre filling the sky to the north."
      fullDescription="The Ghorepani–Poon Hill loop is the most popular short trek in Nepal and one of the most rewarding. Starting from Nayapul (or Tikhedhunga), the route climbs through dense rhododendron forest — the largest rhododendron forest in Nepal — to Ghorepani at 2,860m. The pre-dawn hike to Poon Hill takes 45 minutes to an hour and always draws a crowd, but the view is wide enough that the summit never feels overcrowded once the sun crests the horizon. The return loop via Tadapani and Ghandruk adds cultural immersion through traditional Gurung villages."
      stats={[
        { label: "Altitude", value: "3,210 m" },
        { label: "Best Season", value: "Oct–Nov, Mar–May" },
        { label: "Trek Duration", value: "4–6 Days" },
        { label: "From Pokhara", value: "2 hrs drive to trailhead" },
      ]}
      highlights={[
        "360° Himalayan panorama: Dhaulagiri (8,167m), Annapurna South, Annapurna I (8,091m), and Machhapuchhre",
        "Pre-dawn sunrise hike by torchlight — one of Nepal's most iconic trekking experiences",
        "Dense rhododendron forests in full crimson and pink bloom from late February to April",
        "Traditional Gurung and Magar villages of Ghorepani, Tadapani, and Ghandruk on the loop",
        "Short, accessible trek requiring no technical skill — suitable for fit first-timers",
        "ACAP (Annapurna Conservation Area) model forest, one of the best-managed in the Himalaya",
      ]}
      bestTime="March and April are peak season for rhododendron blooms, with vivid red, pink, and white flowers lining the trails from 2,000m to 3,000m. October and November offer the clearest mountain views and most reliable weather. The mornings are cold on Poon Hill at any time of year (bring a down jacket); afternoons are generally warm until November. The monsoon (June–September) closes the trail with heavy rainfall and leeches."
      howToGet="Drive or take a local bus from Pokhara to Nayapul (roughly 1.5–2 hours, 42 km). The classic route begins at Tikhedhunga or Nayapul and ascends via Ulleri's famous stone staircase to Ghorepani. All-inclusive permits required: TIMS card and ACAP permit, both available in Pokhara. The route is well-marked with teahouses every hour of the walk."
      gallery={[
        "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800",
        "https://images.unsplash.com/photo-1565073182887-6bcefbe225b1?w=800",
        "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800",
        "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800",
        "https://images.unsplash.com/photo-1529444433747-6e63fd64b7c5?w=800",
        "https://images.unsplash.com/photo-1573165706638-5e37e02c8d20?w=800",
      ]}
      relatedPackages={[
        {
          title: "Poon Hill Ghorepani Trek",
          href: "/contact-us",
          duration: "7 Days",
          difficulty: "Moderate",
          price: "From $790",
          image:
            "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=400",
        },
        {
          title: "Annapurna Base Camp via Poon Hill",
          href: "/contact-us",
          duration: "14 Days",
          difficulty: "Moderate–Challenging",
          price: "From $1,290",
          image:
            "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400",
        },
      ]}
      relatedPlaces={[
        {
          title: "Pokhara",
          href: "/destinations/annapurna-region/pokhara",
          image:
            "https://images.unsplash.com/photo-1565073182887-6bcefbe225b1?w=800",
          description:
            "The lakeside adventure city that serves as the gateway for the Poon Hill trek.",
        },
        {
          title: "Annapurna Base Camp",
          href: "/destinations/annapurna-region/annapurna-base-camp",
          image:
            "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800",
          description:
            "The Annapurna Sanctuary at 4,130m, reachable via a longer extension from Ghandruk.",
        },
        {
          title: "Manang Valley",
          href: "/destinations/annapurna-region/manang-valley",
          image:
            "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800",
          description:
            "The key acclimatisation village on the classic Annapurna Circuit route.",
        },
      ]}
    />
  );
}
