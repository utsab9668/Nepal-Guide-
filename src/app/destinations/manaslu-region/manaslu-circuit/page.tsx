import PlaceInfoPage from "@/components/shared/PlaceInfoPage";

export const metadata = {
  title: "Manaslu Circuit — Manaslu Region",
  description:
    "The Manaslu Circuit is one of Nepal's last great remote treks — a 14–18 day loop around the world's eighth highest mountain, crossing the Larkya La (5,160m) with restricted-area permits required.",
};

export default function ManasluCircuitPage() {
  return (
    <PlaceInfoPage
      heroImage="https://images.unsplash.com/photo-1529444433747-6e63fd64b7c5?w=1600"
      heroAlt="Manaslu Circuit trail with Manaslu (8,163m) in the background, Nepal"
      breadcrumb={[
        { label: "Destinations", href: "/destinations" },
        { label: "Manaslu Region", href: "/destinations/manaslu-region" },
      ]}
      name="Manaslu Circuit"
      tagline="Nepal's Premier Wilderness Circuit"
      description="The Manaslu Circuit is a 177 km loop around Manaslu (8,163m) — the world's eighth highest mountain — in the Gorkha district of central Nepal. Sealed to foreigners until 1991, the route retains a wilderness quality that the busier Everest and Annapurna circuits have largely lost: narrow trail sections, remote teahouses, traditional Nubri and Tsum Buddhist villages, and long stretches without mobile phone signal. The highlight is the Larkya La pass (5,160m) — a glaciated high-altitude crossing with views of Himlung (7,126m), Cheo Himal, and Kang Guru."
      fullDescription="The trek begins at Soti Khola in the Buri Gandaki valley and follows the river north through sub-tropical jungle, waterfalls, and gorges before the terrain opens into high-altitude Tibetan Buddhist culture at Deng, Namrung, and Lho — a village with a dramatic north face of Manaslu filling the entire sky. After Samagaon (the classic acclimatisation stop) the trail crosses the Larkya La to descend into the Marsyangdi valley toward Bhimthang and Besisahar, where it joins the Annapurna Circuit road. The restricted-area permit (MCAP + ECOT, USD ~100) and a licensed trekking guide are mandatory throughout."
      stats={[
        { label: "Larkya La Pass", value: "5,160 m" },
        { label: "Best Season", value: "Oct–Nov, Mar–May" },
        { label: "Trek Duration", value: "14–18 Days" },
        { label: "Restricted Permit", value: "USD ~100 (MCAP + ECOT)" },
      ]}
      highlights={[
        "Larkya La (5,160m) — a glaciated pass crossing with Himlung, Cheo Himal, and Kang Guru views",
        "North face of Manaslu (8,163m) towering above Lho and Samagaon villages",
        "Pristine Nubri Buddhist culture with active gompas and chortens virtually unchanged for centuries",
        "Remote Buri Gandaki gorge — waterfalls, hanging bridges, and tropical forest on the lower trail",
        "Restricted-area permit keeping visitor numbers low and the experience genuinely wild",
        "Natural combination with the Tsum Valley for a 20–24 day extended circuit",
      ]}
      bestTime="October and November are optimal: the Larkya La is snow-free, skies are clear, and the north face of Manaslu is fully visible. March to May is excellent, with spring flowers and long daylight hours for the high-pass crossing. The monsoon (June–September) is generally unsuitable; the lower Buri Gandaki valley is prone to landslides. December to February sees the Larkya La buried in snow — only experienced mountaineers with guides should attempt it."
      howToGet="Drive from Kathmandu to Arughat or Soti Khola (6–8 hours) via Gorkha to begin the trek. Alternatively, drive to Besisahar and walk the circuit in reverse (Larkya La from the Marsyangdi side). All trekkers must hold the Manaslu Conservation Area Permit (MCAP), Restricted Area Permit (through a registered agency), and TIMS card. A licensed guide is legally required. The trek ends near Besisahar, from where buses run to Kathmandu or Pokhara."
      gallery={[
        "https://images.unsplash.com/photo-1529444433747-6e63fd64b7c5?w=800",
        "https://images.unsplash.com/photo-1575728252059-db39e3f98f27?w=800",
        "https://images.unsplash.com/photo-1573165706638-5e37e02c8d20?w=800",
        "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800",
        "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800",
        "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800",
      ]}
      relatedPackages={[
        {
          title: "Manaslu Circuit Trek",
          href: "/contact-us",
          duration: "16 Days",
          difficulty: "Strenuous",
          price: "From $1,790",
          image:
            "https://images.unsplash.com/photo-1529444433747-6e63fd64b7c5?w=400",
        },
        {
          title: "Manaslu Circuit with Tsum Valley",
          href: "/contact-us",
          duration: "22 Days",
          difficulty: "Strenuous",
          price: "From $2,490",
          image:
            "https://images.unsplash.com/photo-1573165706638-5e37e02c8d20?w=400",
        },
      ]}
      relatedPlaces={[
        {
          title: "Larkya La Pass",
          href: "/destinations/manaslu-region/larkya-la-pass",
          image:
            "https://images.unsplash.com/photo-1575728252059-db39e3f98f27?w=800",
          description:
            "The 5,160m glacier crossing at the heart of the Manaslu Circuit.",
        },
        {
          title: "Tsum Valley",
          href: "/destinations/manaslu-region/tsum-valley",
          image:
            "https://images.unsplash.com/photo-1573165706638-5e37e02c8d20?w=800",
          description:
            "The hidden sacred valley off the main Circuit, an add-on of 5–7 days.",
        },
        {
          title: "Manaslu Base Camp",
          href: "/destinations/manaslu-region/manaslu-base-camp",
          image:
            "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800",
          description:
            "The 4,800m base camp on the northeast face, an optional extension from Samagaon.",
        },
      ]}
    />
  );
}
