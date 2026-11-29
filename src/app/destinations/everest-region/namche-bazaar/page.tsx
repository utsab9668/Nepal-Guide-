import PlaceInfoPage from "@/components/shared/PlaceInfoPage";

export const metadata = {
  title: "Namche Bazaar — Everest Region",
  description:
    "Namche Bazaar is the vibrant Sherpa capital of the Khumbu at 3,440m — a bustling market town that serves as the main acclimatisation stop on the way to Everest Base Camp.",
};

export default function NamcheBazaarPage() {
  return (
    <PlaceInfoPage
      heroImage="https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=1600"
      heroAlt="Namche Bazaar — Sherpa capital of the Khumbu, Nepal"
      breadcrumb={[
        { label: "Destinations", href: "/destinations" },
        { label: "Everest Region", href: "/destinations/everest-region" },
      ]}
      name="Namche Bazaar"
      tagline="The Sherpa Capital of the World"
      description="Namche Bazaar sits at 3,440m in a natural amphitheatre carved into the hillside of the Khumbu valley, and is the beating heart of the Everest region. Its famous Saturday market has drawn Sherpa traders and Tibetan merchants for centuries, and the town today is a thriving hub of teahouses, gear shops, bakeries, and museums."
      fullDescription="Almost every Everest or Khumbu trekker spends at least two nights here for acclimatisation, and the town rewards the extra time. The Sherpa Culture Museum and the Sagarmatha National Park Visitor Centre are both excellent. A short uphill walk from town reaches the Everest View Hotel at 3,962m — the world's highest situated hotel — where clear mornings deliver a jaw-dropping panorama of Everest, Lhotse, and Ama Dablam over a cup of tea."
      stats={[
        { label: "Altitude", value: "3,440 m" },
        { label: "Best Season", value: "Oct–Nov, Mar–May" },
        { label: "Trek from Lukla", value: "2 Days" },
        { label: "Acclimatisation", value: "2 nights recommended" },
      ]}
      highlights={[
        "Famous Saturday bazaar selling Tibetan goods, fresh produce, and trekking equipment",
        "Sherpa Culture Museum showcasing traditional dress, tools, and mountaineering history",
        "Sagarmatha National Park Visitor Centre with wildlife displays and park information",
        "Everest View Hotel at 3,962m — a sunrise panorama of Everest, Lhotse, and Ama Dablam",
        "Gompa (monastery) perched above town, active with morning and evening prayers",
        "Wide range of lodges, bakeries, and restaurants catering to every budget",
      ]}
      bestTime="October to November offers the clearest skies and most stable weather, with crisp mountain views and trail conditions at their best. March to May is equally popular, with rhododendron forests in full bloom on the approach from Lukla. December to February is cold but quiet, with fewer trekkers and reliable clear days. Monsoon (June–September) brings low cloud and leeches on lower trails."
      howToGet="Fly from Kathmandu to Tenzing-Hillary Airport in Lukla (roughly 35 minutes), then trek northeast for two days through Phakding and the Dudh Koshi gorge to reach Namche Bazaar. The trail crosses two dramatic suspension bridges and climbs steeply to the town entrance. Lukla flights are weather-dependent; always allow buffer days at either end of your trip."
      gallery={[
        "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800",
        "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800",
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
        { day: 5, label: "Namche", altitude: 3440 },
      ]}
      mapEmbedUrl="https://maps.google.com/maps?q=Namche+Bazaar+Nepal&z=13&output=embed"
      relatedPackages={[
        {
          title: "Everest Base Camp Classic Trek",
          href: "/contact-us",
          duration: "14 Days",
          difficulty: "Challenging",
          price: "From $1,490",
          image:
            "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=400",
        },
        {
          title: "Everest Three Passes Trek",
          href: "/contact-us",
          duration: "20 Days",
          difficulty: "Strenuous",
          price: "From $1,890",
          image:
            "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400",
        },
      ]}
      relatedPlaces={[
        {
          title: "Tengboche Monastery",
          href: "/destinations/everest-region/tengboche-monastery",
          image:
            "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800",
          description:
            "The most revered monastery in the Khumbu, framed by Ama Dablam and Everest.",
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
            "The best sunrise viewpoint for Everest's south face at 5,644m.",
        },
      ]}
    />
  );
}
