import PlaceInfoPage from "@/components/shared/PlaceInfoPage";

export const metadata = {
  title: "Mustang — Annapurna Region",
  description:
    "Mustang — the Forbidden Kingdom — is a restricted high-altitude desert north of the Annapurna range, home to Lo Manthang's whitewashed walled city, ochre cliffs, and ancient Tibetan culture.",
};

export default function MustangPage() {
  return (
    <PlaceInfoPage
      heroImage="https://images.unsplash.com/photo-1529444433747-6e63fd64b7c5?w=1600"
      heroAlt="Lo Manthang walled city in Upper Mustang, Nepal"
      breadcrumb={[
        { label: "Destinations", href: "/destinations" },
        { label: "Annapurna Region", href: "/destinations/annapurna-region" },
      ]}
      name="Mustang"
      tagline="The Last Forbidden Kingdom"
      description="Mustang is a former Buddhist kingdom in the high-altitude rain shadow north of the Annapurna and Dhaulagiri massifs, sitting above 3,800m along the upper Kali Gandaki valley. Sealed to foreign visitors until 1992, Upper Mustang still requires a special restricted-area permit and remains one of the most culturally intact Tibetan regions outside Tibet itself. Its landscape of eroded ochre and red cliffs, cave dwellings carved into cliff faces, and deep wind-scoured canyons is unlike anywhere else in Nepal."
      fullDescription="The walled city of Lo Manthang, the ancient capital, is Upper Mustang's centrepiece — a cluster of whitewashed buildings, royal palace, and four active monasteries contained within a mud-brick defensive wall. The kingdom was ruled by its own king (Lo Gyalpo) until Nepal abolished the monarchy in 2008; the former king's family still resides in Lo Manthang. The annual Tiji Festival, held in Lo Manthang each May, is one of the most dramatic Buddhist festivals in the Himalaya. Upper Mustang can only be visited with a licensed guide and costs USD 500 for a 10-day permit in addition to standard ACAP fees."
      stats={[
        { label: "Altitude", value: "3,800 m+" },
        { label: "Best Season", value: "Mar–Nov (rain-shadow year-round)" },
        { label: "Special Permit", value: "USD 500 / 10 days" },
        { label: "Lo Manthang", value: "3,840 m" },
      ]}
      highlights={[
        "Lo Manthang — ancient whitewashed walled city with royal palace and four functioning monasteries",
        "Dramatic ochre and red eroded cliffs, canyons, and thousands of cliff-face cave dwellings",
        "Tiji Festival (May) — three days of masked dancing and ritual at Lo Manthang",
        "Rain-shadow desert landscape: accessible even during Nepal's monsoon season",
        "Ancient sky caves (choktse) discovered to contain 55 Tibetan manuscripts and human remains",
        "Tibetan Buddhist culture and Loba language preserved almost untouched for centuries",
      ]}
      bestTime="March to November is the broad trekking window. Upper Mustang's rain-shadow location means it receives very little monsoon rainfall, making it one of the few Nepal treks viable June through August — when the rest of Nepal is wet. The Tiji Festival in May is a spectacular reason to visit in spring. October and November offer the clearest skies and finest photography light. December to February is cold but passable with the right equipment."
      howToGet="Fly from Pokhara to Jomsom (25 minutes) or trek the lower Mustang/Jomsom trail (5–7 days from Pokhara via Tatopani). From Jomsom, the Upper Mustang trek begins north through Kagbeni, Chele, Ghami, and Tsarang to Lo Manthang — typically 8–10 days round trip from Jomsom. A special Upper Mustang Restricted Area Permit (USD 500/10 days) and ACAP permit are required; a licensed trekking guide is mandatory."
      gallery={[
        "https://images.unsplash.com/photo-1529444433747-6e63fd64b7c5?w=800",
        "https://images.unsplash.com/photo-1573165706638-5e37e02c8d20?w=800",
        "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800",
        "https://images.unsplash.com/photo-1575728252059-db39e3f98f27?w=800",
        "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800",
        "https://images.unsplash.com/photo-1565073182887-6bcefbe225b1?w=800",
      ]}
      relatedPackages={[
        {
          title: "Upper Mustang Trek",
          href: "/contact-us",
          duration: "14 Days",
          difficulty: "Moderate",
          price: "From $2,490",
          image:
            "https://images.unsplash.com/photo-1529444433747-6e63fd64b7c5?w=400",
        },
        {
          title: "Mustang & Jomsom Trek",
          href: "/contact-us",
          duration: "18 Days",
          difficulty: "Moderate",
          price: "From $2,890",
          image:
            "https://images.unsplash.com/photo-1573165706638-5e37e02c8d20?w=400",
        },
      ]}
      relatedPlaces={[
        {
          title: "Jomsom & Muktinath",
          href: "/destinations/annapurna-region/jomsom-muktinath",
          image:
            "https://images.unsplash.com/photo-1573165706638-5e37e02c8d20?w=800",
          description:
            "The gateway towns at the start of the Upper Mustang restricted zone.",
        },
        {
          title: "Manang Valley",
          href: "/destinations/annapurna-region/manang-valley",
          image:
            "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800",
          description:
            "The key Annapurna Circuit stop on the other side of Thorong La from Mustang.",
        },
        {
          title: "Pokhara",
          href: "/destinations/annapurna-region/pokhara",
          image:
            "https://images.unsplash.com/photo-1565073182887-6bcefbe225b1?w=800",
          description:
            "The regional hub from which Jomsom flights and Mustang permits are arranged.",
        },
      ]}
    />
  );
}
