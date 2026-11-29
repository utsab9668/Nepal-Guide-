import PlaceInfoPage from "@/components/shared/PlaceInfoPage";

export const metadata = {
  title: "Tengboche Monastery — Everest Region",
  description:
    "Tengboche Monastery at 3,867m is the most famous monastery in the Khumbu, set against the iconic silhouette of Ama Dablam and home to the annual Mani Rimdu festival.",
};

export default function TengbocheMonasteryPage() {
  return (
    <PlaceInfoPage
      heroImage="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1600"
      heroAlt="Tengboche Monastery with Ama Dablam in the background, Khumbu Nepal"
      breadcrumb={[
        { label: "Destinations", href: "/destinations" },
        { label: "Everest Region", href: "/destinations/everest-region" },
      ]}
      name="Tengboche Monastery"
      tagline="The Soul of the Khumbu"
      description="Perched at 3,867m on a ridge with one of the most dramatic mountain backdrops on Earth, Tengboche Monastery (Thyangboche) is the spiritual heart of the Khumbu region. Founded in 1916 and rebuilt after fires in 1934 and 1989, the monastery is the largest in the Khumbu and home to around 40 monks. The view from its courtyard — Ama Dablam, Everest, Nuptse, and Lhotse rising above pine and rhododendron forests — is one of the most photographed in Nepal."
      fullDescription="Tengboche is a natural overnight stop on the classic Everest Base Camp route, roughly halfway between Namche Bazaar and Base Camp. Mornings here are magical: the monastery bell rings before dawn, monks chant prayers inside the gompa, and yaks graze in meadows below. The annual Mani Rimdu festival — held in October/November at the full moon — draws trekkers and pilgrims alike for three days of masked Cham dancing and Buddhist ritual. Visitors may attend the public prayer ceremonies with respect for monastery rules."
      stats={[
        { label: "Altitude", value: "3,867 m" },
        { label: "Best Season", value: "Oct–Nov, Mar–May" },
        { label: "Trek from Namche", value: "1 Day" },
        { label: "Founded", value: "1916 (rebuilt 1989)" },
      ]}
      highlights={[
        "Largest and most revered monastery in the Khumbu, home to around 40 resident monks",
        "Spectacular courtyard views of Ama Dablam, Everest, Nuptse, and Lhotse",
        "Annual Mani Rimdu festival with traditional masked Cham dancing (October/November)",
        "Morning and evening prayer ceremonies open to respectful visitors",
        "Dense rhododendron and juniper forest surrounding the monastery ridge",
        "Natural acclimatisation stop with clean lodges and teahouses in the village below",
      ]}
      bestTime="October and November are ideal: the skies are clear, Ama Dablam glows gold in evening light, and the Mani Rimdu festival often falls in this window. March to May brings rhododendron blooms in the forests between Namche and Tengboche, creating vivid red and pink displays on the trail. Avoid the monsoon months (June–September) when cloud frequently obscures the mountains and trails become slippery."
      howToGet="From Namche Bazaar, the trail descends into the Dudh Koshi valley, crosses a suspension bridge at Phunki Tenga, and climbs steeply through forest to Tengboche — roughly five to six hours of trekking. The route is well-marked and passes through Kyangjuma and Sanasa. Acclimatise properly in Namche before making the climb to avoid altitude sickness."
      gallery={[
        "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800",
        "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800",
        "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800",
        "https://images.unsplash.com/photo-1575728252059-db39e3f98f27?w=800",
        "https://images.unsplash.com/photo-1529444433747-6e63fd64b7c5?w=800",
        "https://images.unsplash.com/photo-1573165706638-5e37e02c8d20?w=800",
      ]}
      altitudeProfile={[
        { day: 1, label: "Kathmandu", altitude: 1400 },
        { day: 2, label: "Phakding", altitude: 2610 },
        { day: 3, label: "Namche", altitude: 3440 },
        { day: 4, label: "Namche (rest)", altitude: 3440 },
        { day: 5, label: "Tengboche", altitude: 3867 },
      ]}
      mapEmbedUrl="https://maps.google.com/maps?q=Tengboche+Monastery+Nepal&z=13&output=embed"
      relatedPackages={[
        {
          title: "Everest Base Camp Classic Trek",
          href: "/contact-us",
          duration: "14 Days",
          difficulty: "Challenging",
          price: "From $1,490",
          image:
            "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=400",
        },
        {
          title: "Everest Panorama Trek",
          href: "/contact-us",
          duration: "10 Days",
          difficulty: "Moderate",
          price: "From $1,190",
          image:
            "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=400",
        },
      ]}
      relatedPlaces={[
        {
          title: "Namche Bazaar",
          href: "/destinations/everest-region/namche-bazaar",
          image:
            "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800",
          description:
            "The lively Sherpa capital at 3,440m — gateway to the high Khumbu.",
        },
        {
          title: "Everest Base Camp",
          href: "/destinations/everest-region/everest-base-camp",
          image:
            "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800",
          description:
            "The legendary 5,364m camp at the foot of the Khumbu Icefall.",
        },
        {
          title: "Kala Patthar",
          href: "/destinations/everest-region/kala-patthar",
          image:
            "https://images.unsplash.com/photo-1575728252059-db39e3f98f27?w=800",
          description:
            "The premier Everest sunrise viewpoint at 5,644m.",
        },
      ]}
    />
  );
}
