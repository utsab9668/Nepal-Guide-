import PlaceInfoPage from "@/components/shared/PlaceInfoPage";

export const metadata = {
  title: "Tsum Valley — Manaslu Region",
  description:
    "Tsum Valley is a hidden sacred valley in the Manaslu Conservation Area, home to ancient Tibetan Buddhist culture, cave gompas, and pristine Himalayan scenery with a restricted-area permit required.",
};

export default function TsumValleyPage() {
  return (
    <PlaceInfoPage
      heroImage="https://images.unsplash.com/photo-1573165706638-5e37e02c8d20?w=1600"
      heroAlt="Tsum Valley with ancient gompa and snow peaks, Manaslu Conservation Area Nepal"
      breadcrumb={[
        { label: "Destinations", href: "/destinations" },
        { label: "Manaslu Region", href: "/destinations/manaslu-region" },
      ]}
      name="Tsum Valley"
      tagline="The Hidden Sacred Valley"
      description="Tsum Valley — meaning 'vivid' in Tibetan — is a remote side valley branching off the Buri Gandaki gorge in the Manaslu Conservation Area, flanked to the north by the Nepal–Tibet border ridge. Sealed to outside visitors until 2008, the valley has preserved a form of Tibetan Buddhist culture so intact that it is sometimes described as a living museum of medieval Himalayan civilisation. Its name, Kyirong Tsum, means the 'happy valley' in Tibetan, and the landscape of dramatic gorges, terraced barley fields, and ancient cliff-face gompas justifies the description."
      fullDescription="The valley is divided into Upper Tsum (Nupri) and Lower Tsum, separated by a gorge. The key cultural sites are the Mu Gompa (3,700m) — the largest monastery in the valley, occupied by resident monks and nuns — and Rachen Gompa, a nunnery renowned across the region. The cliffs above the valley contain hundreds of ancient meditiation caves, some containing Tibetan manuscripts and artworks. The valley is populated by the Tsumba people, Tibetan Buddhists who maintain their own language, dress, and customs. Prayer flags string between farmhouses, mani wheels turn at every water source, and chortens mark every village entrance. The restricted-area permit for Tsum Valley costs USD 35 per week."
      stats={[
        { label: "Altitude Range", value: "2,200–4,000 m" },
        { label: "Best Season", value: "Oct–Nov, Mar–May" },
        { label: "Special Permit", value: "USD 35 per week" },
        { label: "Trek Duration", value: "14–18 Days (with Manaslu Circuit)" },
      ]}
      highlights={[
        "Mu Gompa (3,700m) — the principal monastery of the valley, with resident monks in unbroken tradition",
        "Rachen Gompa nunnery — one of the most important Buddhist nunneries in Nepal",
        "Ancient cave gompas and meditation retreats carved into the valley's cliffs",
        "Tsumba people — a Tibetan Buddhist community maintaining medieval customs and language",
        "Prayer mani walls stretching hundreds of metres through the valley floor",
        "Restricted-area permit keeping visitor numbers extremely low and the culture undisturbed",
      ]}
      bestTime="October to November is the classic window: the skies are clear and the barley harvest festival season sees the valley at its most culturally active. March to May is also popular, with spring flowers and the long Losar celebrations in February–March. The valley receives less monsoon rain than southern Nepal due to its high ridges; June and July are passable but cloud is frequent. Winter (December–February) is cold but feasible at the lower altitudes."
      howToGet="Access from Soti Khola, the starting point of the Manaslu Circuit, via the lower Buri Gandaki valley. At Lokpa (roughly 4 days from Soti Khola), the trail branches north into Tsum Valley, reaching Chhekampar and then the upper valley in 2–3 more days. The Restricted Area Permit for Tsum Valley must be obtained through a registered trekking agency in Kathmandu in addition to the MCAP permit. A licensed guide is mandatory."
      gallery={[
        "https://images.unsplash.com/photo-1573165706638-5e37e02c8d20?w=800",
        "https://images.unsplash.com/photo-1529444433747-6e63fd64b7c5?w=800",
        "https://images.unsplash.com/photo-1575728252059-db39e3f98f27?w=800",
        "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800",
        "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800",
        "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800",
      ]}
      relatedPackages={[
        {
          title: "Tsum Valley Trek",
          href: "/contact-us",
          duration: "18 Days",
          difficulty: "Challenging",
          price: "From $2,190",
          image:
            "https://images.unsplash.com/photo-1573165706638-5e37e02c8d20?w=400",
        },
        {
          title: "Manaslu Circuit with Tsum Valley",
          href: "/contact-us",
          duration: "22 Days",
          difficulty: "Strenuous",
          price: "From $2,490",
          image:
            "https://images.unsplash.com/photo-1529444433747-6e63fd64b7c5?w=400",
        },
      ]}
      relatedPlaces={[
        {
          title: "Manaslu Circuit",
          href: "/destinations/manaslu-region/manaslu-circuit",
          image:
            "https://images.unsplash.com/photo-1529444433747-6e63fd64b7c5?w=800",
          description:
            "The main circuit, accessed from the same lower Buri Gandaki trailhead.",
        },
        {
          title: "Larkya La Pass",
          href: "/destinations/manaslu-region/larkya-la-pass",
          image:
            "https://images.unsplash.com/photo-1575728252059-db39e3f98f27?w=800",
          description:
            "The 5,160m pass crossing that completes the Manaslu Circuit after the Tsum Valley add-on.",
        },
        {
          title: "Manaslu Base Camp",
          href: "/destinations/manaslu-region/manaslu-base-camp",
          image:
            "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800",
          description:
            "The base camp of the eighth highest mountain, an extension from Samagaon.",
        },
      ]}
    />
  );
}
