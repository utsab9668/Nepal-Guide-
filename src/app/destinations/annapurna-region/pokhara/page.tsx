import PlaceInfoPage from "@/components/shared/PlaceInfoPage";

export const metadata = {
  title: "Pokhara — Annapurna Region",
  description:
    "Pokhara is Nepal's adventure capital — a lakeside city at 822m with reflections of the Annapurna massif in Fewa Lake, paragliding over the valley, and Sarangkot's famous sunrise.",
};

export default function PokharaPage() {
  return (
    <PlaceInfoPage
      heroImage="https://images.unsplash.com/photo-1565073182887-6bcefbe225b1?w=1600"
      heroAlt="Pokhara lakeside with Annapurna range reflected in Fewa Lake, Nepal"
      breadcrumb={[
        { label: "Destinations", href: "/destinations" },
        { label: "Annapurna Region", href: "/destinations/annapurna-region" },
      ]}
      name="Pokhara"
      tagline="Nepal's Adventure Capital"
      description="Pokhara sits at 822m at the foot of the Annapurna Himalaya, spread around the shores of the tranquil Fewa Lake. On clear mornings, the snow-capped summits of Annapurna South, Machhapuchhre (Fishtail), and Dhaulagiri are reflected in the lake's still water — a sight that consistently ranks among the most beautiful in Nepal. The city is the starting and finishing point for Annapurna trekking, and a thriving hub for adventure sports."
      fullDescription="Beyond its famous backdrop, Pokhara offers paragliding from Sarangkot ridge (arguably the best paragliding site in Asia), ultralight flights over the Annapurnas, boating on Fewa Lake, and white-water rafting on the Seti and Kali Gandaki rivers. The World Peace Pagoda on a hill south of the lake delivers panoramic views across the valley to the Annapurna massif. The lakeside Prithvi Chowk area has Nepal's best concentration of cafes, restaurants, and gear shops outside Kathmandu. Sunrise from Sarangkot (1,592m) — easily reached by taxi or a 90-minute walk — is a classic."
      stats={[
        { label: "Altitude", value: "822 m" },
        { label: "Best Season", value: "Oct–Nov, Mar–May" },
        { label: "From Kathmandu", value: "6–7 hrs drive / 25 min flight" },
        { label: "Fewa Lake", value: "4.4 km²" },
      ]}
      highlights={[
        "Fewa Lake with mirror reflections of Machhapuchhre and the Annapurna massif at dawn",
        "Paragliding from Sarangkot — a 30-minute flight over the lake with Himalayan panoramas",
        "Sarangkot sunrise: Dhaulagiri, Annapurna I, Annapurna South, and Machhapuchhre in one sweep",
        "World Peace Pagoda — a gleaming white stupa with 360° valley and mountain views",
        "Gateway to the Annapurna Circuit and Annapurna Base Camp treks",
        "Devi's Fall (Patale Chhango) and the Gupteshwor Mahadev Cave near the airport",
      ]}
      bestTime="October to November brings the clearest skies, lowest humidity, and the best mountain reflections on Fewa Lake. March and April add blooming rhododendrons to the hillsides above the city. December and January are cool but mostly clear — excellent for paragliding. The monsoon (June–September) brings lush green scenery and dramatic waterfalls but frequent cloud cover obscures the mountains."
      howToGet="From Kathmandu, Pokhara is reachable by a 25-minute domestic flight or a 6–7 hour drive/bus along the Prithvi Highway (200 km). Tourist buses depart Kathmandu's Thamel district every morning and are the most popular option. Pokhara Airport has regular Yeti, Buddha Air, and Shree Airlines connections. The city centre is compact and walkable; motorbike taxis and local tempos connect the lakeside to the bus park and airport."
      gallery={[
        "https://images.unsplash.com/photo-1565073182887-6bcefbe225b1?w=800",
        "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800",
        "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800",
        "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800",
        "https://images.unsplash.com/photo-1529444433747-6e63fd64b7c5?w=800",
        "https://images.unsplash.com/photo-1573165706638-5e37e02c8d20?w=800",
      ]}
      relatedPackages={[
        {
          title: "Annapurna Base Camp Trek",
          href: "/contact-us",
          duration: "12 Days",
          difficulty: "Moderate",
          price: "From $1,190",
          image:
            "https://images.unsplash.com/photo-1565073182887-6bcefbe225b1?w=400",
        },
        {
          title: "Annapurna Circuit Trek",
          href: "/contact-us",
          duration: "18 Days",
          difficulty: "Challenging",
          price: "From $1,490",
          image:
            "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=400",
        },
      ]}
      relatedPlaces={[
        {
          title: "Poon Hill",
          href: "/destinations/annapurna-region/poon-hill",
          image:
            "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800",
          description:
            "The most famous sunrise viewpoint in the Annapurna foothills at 3,210m.",
        },
        {
          title: "Annapurna Base Camp",
          href: "/destinations/annapurna-region/annapurna-base-camp",
          image:
            "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800",
          description:
            "The glacial amphitheatre at 4,130m surrounded by towering Annapurna peaks.",
        },
        {
          title: "Jomsom & Muktinath",
          href: "/destinations/annapurna-region/jomsom-muktinath",
          image:
            "https://images.unsplash.com/photo-1573165706638-5e37e02c8d20?w=800",
          description:
            "Sacred pilgrimage site in the dramatic Kali Gandaki gorge.",
        },
      ]}
    />
  );
}
