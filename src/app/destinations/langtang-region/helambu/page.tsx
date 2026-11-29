import PlaceInfoPage from "@/components/shared/PlaceInfoPage";

export const metadata = {
  title: "Helambu — Langtang Region",
  description:
    "Helambu is an accessible Sherpa circuit north of Kathmandu at 2,000–3,500m, threading through traditional villages, apple orchards, and forested ridges with striking Himalayan views.",
};

export default function HelambuPage() {
  return (
    <PlaceInfoPage
      heroImage="https://images.unsplash.com/photo-1529444433747-6e63fd64b7c5?w=1600"
      heroAlt="Helambu Sherpa village on a forested ridge north of Kathmandu, Nepal"
      breadcrumb={[
        { label: "Destinations", href: "/destinations" },
        { label: "Langtang Region", href: "/destinations/langtang-region" },
      ]}
      name="Helambu"
      tagline="The Sherpa Valleys Closest to Kathmandu"
      description="Helambu is a network of Sherpa villages scattered across a series of forested ridges and valleys at 2,000–3,500m immediately north of Kathmandu in the Sindhupalchowk and Rasuwa districts. It offers a quieter, more culturally immersive alternative to the busier Everest and Annapurna circuits, with traditional two-storey Sherpa farmhouses, apple and peach orchards, prayer-flag-strung ridges, and working monasteries at every major village."
      fullDescription="The main Helambu circuit links the villages of Melamchigaon, Tarke Ghyang, Sermathang, and Chisapani in a 5–7 day loop. Each village has characterful teahouses and gompas; Tarke Ghyang has an impressive 300-year-old gompa and an annual festival in spring. The region is noted for its apples and apple-based products — trekkers pass through orchards in blossom in spring and laden with fruit in autumn. Helambu is also the most convenient starting region for reaching the sacred Gosainkund Lakes, linking via Kutumsang and the Lauribina La. The rebuilt Chisapani viewpoint at 2,194m is the classic first-day destination from Sundarijal on Kathmandu's northern edge."
      stats={[
        { label: "Altitude Range", value: "2,000–3,500 m" },
        { label: "Best Season", value: "Oct–Nov, Mar–May" },
        { label: "From Kathmandu", value: "1–2 hrs drive to trailhead" },
        { label: "Trek Duration", value: "5–7 Days" },
      ]}
      highlights={[
        "Traditional Sherpa villages of Tarke Ghyang, Melamchigaon, and Sermathang",
        "Apple and peach orchards in blossom (spring) and harvest (autumn)",
        "300-year-old Tarke Ghyang Gompa — one of the largest monasteries in the Helambu area",
        "Chisapani ridge viewpoint (2,194m) — sunrise over Himalchuli, Ganesh Himal, and the Langtang range",
        "Natural gateway to Gosainkund Lakes via Kutumsang and Lauribina La",
        "Closest multi-day Himalayan trek to Kathmandu — trailhead accessible by local bus",
      ]}
      bestTime="October and November are peak season for clear views and stable weather. March and April bring apple and rhododendron blossoms, filling the orchards and forest edges with colour. The region is trekked year-round; the monsoon brings lush greenery and waterfalls but cloud cover blocks mountain views from June to September. December and January are cold on the higher ridges but offer solitude and crisp visibility."
      howToGet="The most popular trailhead is Sundarijal on Kathmandu's northern edge — reachable by local taxi in 45 minutes. From Sundarijal, the trail climbs through the Shivapuri Nagarjun National Park forest to Chisapani (2,194m) in 4–5 hours. Alternatively, start in Melamchi Pul Bazaar (2 hours from Kathmandu by bus) for a different entry. Langtang National Park and TIMS permits are required; available in Kathmandu or at Dhunche."
      gallery={[
        "https://images.unsplash.com/photo-1529444433747-6e63fd64b7c5?w=800",
        "https://images.unsplash.com/photo-1573165706638-5e37e02c8d20?w=800",
        "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800",
        "https://images.unsplash.com/photo-1575728252059-db39e3f98f27?w=800",
        "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800",
        "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800",
      ]}
      relatedPackages={[
        {
          title: "Helambu Circuit Trek",
          href: "/contact-us",
          duration: "7 Days",
          difficulty: "Easy–Moderate",
          price: "From $690",
          image:
            "https://images.unsplash.com/photo-1529444433747-6e63fd64b7c5?w=400",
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
          title: "Gosainkund Lakes",
          href: "/destinations/langtang-region/gosainkund-lakes",
          image:
            "https://images.unsplash.com/photo-1575728252059-db39e3f98f27?w=800",
          description:
            "Sacred alpine lakes reached via the Lauribina La, the classic Helambu extension.",
        },
        {
          title: "Tamang Heritage Trail",
          href: "/destinations/langtang-region/tamang-heritage-trail",
          image:
            "https://images.unsplash.com/photo-1573165706638-5e37e02c8d20?w=800",
          description:
            "The cultural homestay trail through Tamang villages in the Langtang buffer zone.",
        },
        {
          title: "Langtang Valley",
          href: "/destinations/langtang-region/langtang-valley",
          image:
            "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800",
          description:
            "The Valley of Glaciers to the north, linked via Gosainkund on the classic grand circuit.",
        },
      ]}
    />
  );
}
