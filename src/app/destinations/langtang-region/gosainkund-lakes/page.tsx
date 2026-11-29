import PlaceInfoPage from "@/components/shared/PlaceInfoPage";

export const metadata = {
  title: "Gosainkund Lakes — Langtang Region",
  description:
    "Gosainkund at 4,380m is a cluster of sacred alpine lakes revered in both Hinduism and Buddhism, drawing tens of thousands of pilgrims during the Janai Purnima festival each August.",
};

export default function GosainkuindLakesPage() {
  return (
    <PlaceInfoPage
      heroImage="https://images.unsplash.com/photo-1575728252059-db39e3f98f27?w=1600"
      heroAlt="Gosainkund sacred lake with snow-dusted hills and prayer flags, Langtang Nepal"
      breadcrumb={[
        { label: "Destinations", href: "/destinations" },
        { label: "Langtang Region", href: "/destinations/langtang-region" },
      ]}
      name="Gosainkund Lakes"
      tagline="Sacred Alpine Lakes of the Himalayas"
      description="Gosainkund is a cluster of roughly forty glacially-formed lakes strung across a high alpine plateau at 4,380m in Langtang National Park. The main lake — Gosainkunda — is considered sacred by both Hindus and Buddhists. In Hindu tradition, Shiva struck the ground with his trident to create the lake and quench his thirst after swallowing poison during the churning of the cosmic ocean. For Buddhists, Padmasambhava (Guru Rinpoche) meditated beside these waters during his journey into Tibet."
      fullDescription="During Janai Purnima — the August full moon festival — Gosainkund becomes one of the most dramatic religious gatherings in the Himalaya, with anywhere from 10,000 to 50,000 pilgrims making the high-altitude journey to bathe in the lake's icy waters. For trekkers, the route to Gosainkund from the Helambu side via Kutumsang, Ghopte, and Lauribina La (4,610m) is one of the finest ridge treks in Nepal, with views of the Langtang, Jugal, and Rolwaling ranges. The lakes are also reached from the Langtang Valley via the Lauribina La, making a classic trans-regional traverse possible."
      stats={[
        { label: "Altitude", value: "4,380 m" },
        { label: "Best Season", value: "Oct–Nov, Mar–May (also Aug for Janai Purnima)" },
        { label: "Trek Duration", value: "5–7 Days from Kathmandu" },
        { label: "Lauribina La Pass", value: "4,610 m" },
      ]}
      highlights={[
        "Gosainkunda — sacred lake worshipped by millions of Hindus and Tibetan Buddhists",
        "Janai Purnima festival (August full moon) — one of Nepal's most atmospheric high-altitude pilgrimages",
        "Cluster of around 40 glacial lakes across the alpine plateau",
        "Lauribina La (4,610m) ridge crossing with sweeping views of Langtang and Jugal Himal",
        "Natural link between the Langtang Valley and the Helambu circuit",
        "Dramatic high-altitude scenery accessible from Kathmandu in 5–7 days",
      ]}
      bestTime="October and November are ideal for clear mountain reflections on the lakes and stable trail conditions. March to May offers good views and the lake is usually free of ice. August at Janai Purnima is spiritually the most significant time to visit, though weather is unpredictable with monsoon clouds; expect large crowds of pilgrims. The pass can be closed by snow from December to February and should not be attempted without an experienced guide in those months."
      howToGet="The most popular approach begins with a drive from Kathmandu to Dhunche (5–6 hours) or Syabrubesi, then trekking south via Sing Gompa and Lauribina to the lakes — roughly 2 days of walking from Dhunche. Alternatively, approach from Helambu via Melamchigaon, Tarke Ghyang, Kutumsang, and Ghopte — a 3-day approach. Both routes require Langtang National Park and TIMS permits."
      gallery={[
        "https://images.unsplash.com/photo-1575728252059-db39e3f98f27?w=800",
        "https://images.unsplash.com/photo-1529444433747-6e63fd64b7c5?w=800",
        "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800",
        "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800",
        "https://images.unsplash.com/photo-1573165706638-5e37e02c8d20?w=800",
        "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800",
      ]}
      relatedPackages={[
        {
          title: "Gosainkund Lake Trek",
          href: "/contact-us",
          duration: "7 Days",
          difficulty: "Moderate",
          price: "From $790",
          image:
            "https://images.unsplash.com/photo-1575728252059-db39e3f98f27?w=400",
        },
        {
          title: "Langtang, Gosainkund & Helambu Trek",
          href: "/contact-us",
          duration: "14 Days",
          difficulty: "Moderate–Challenging",
          price: "From $1,190",
          image:
            "https://images.unsplash.com/photo-1529444433747-6e63fd64b7c5?w=400",
        },
      ]}
      relatedPlaces={[
        {
          title: "Langtang Valley",
          href: "/destinations/langtang-region/langtang-valley",
          image:
            "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800",
          description:
            "The glacier valley to the north, linked via the Lauribina La ridge.",
        },
        {
          title: "Helambu",
          href: "/destinations/langtang-region/helambu",
          image:
            "https://images.unsplash.com/photo-1529444433747-6e63fd64b7c5?w=800",
          description:
            "The Sherpa village circuit to the south, the classic approach to Gosainkund.",
        },
        {
          title: "Tamang Heritage Trail",
          href: "/destinations/langtang-region/tamang-heritage-trail",
          image:
            "https://images.unsplash.com/photo-1573165706638-5e37e02c8d20?w=800",
          description:
            "The cultural trail through Tamang villages in the Langtang National Park buffer zone.",
        },
      ]}
    />
  );
}
