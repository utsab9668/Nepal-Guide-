import PlaceInfoPage from "@/components/shared/PlaceInfoPage";

export const metadata = {
  title: "Kala Patthar — Everest Region",
  description:
    "Kala Patthar at 5,644m is the finest Everest viewpoint accessible to trekkers, offering a jaw-dropping sunrise panorama of Everest's south face, Nuptse, and Lhotse.",
};

export default function KalaPattharPage() {
  return (
    <PlaceInfoPage
      heroImage="https://images.unsplash.com/photo-1575728252059-db39e3f98f27?w=1600"
      heroAlt="Sunrise from Kala Patthar with Everest and Nuptse in the background, Nepal"
      breadcrumb={[
        { label: "Destinations", href: "/destinations" },
        { label: "Everest Region", href: "/destinations/everest-region" },
      ]}
      name="Kala Patthar"
      tagline="The Finest Everest Sunrise on Earth"
      description="Kala Patthar — Nepali for 'black rock' — is a prominent rocky peak at 5,644m on the southern shoulder of Pumori, sitting directly above Gorak Shep village. It offers the most accessible and arguably most spectacular close-up view of Everest's south face available to non-climbers, along with sweeping panoramas of Nuptse, Lhotse, Changtse, and the Khumbu Glacier far below."
      fullDescription="Most trekkers make the summit push in darkness, departing Gorak Shep at 3–4 am to arrive for sunrise — a decision that is universally rewarded. As the first light catches Everest's pyramid and the Khumbu Icefall begins to glow orange and gold, it is one of the most stirring mountain scenes in the world. The route from Gorak Shep is non-technical but demanding at altitude; the final scramble over loose shale and boulders requires care. Trekkers typically visit Kala Patthar on the same day as or the day after Everest Base Camp."
      stats={[
        { label: "Altitude", value: "5,644 m" },
        { label: "Best Season", value: "Oct–Nov, Mar–May" },
        { label: "From Gorak Shep", value: "2–3 Hours" },
        { label: "Everest Distance", value: "~5 km" },
      ]}
      highlights={[
        "Closest and clearest view of Everest's south face available to trekkers without a climbing permit",
        "Iconic sunrise panorama: Everest (8,849m), Nuptse (7,861m), Lhotse (8,516m), and Pumori (7,161m)",
        "Bird's-eye view of the Khumbu Glacier and the Khumbu Icefall below",
        "Summit prayer flags and cairns mark the highest point most EBC trekkers reach",
        "Classic combination with Everest Base Camp on the same or consecutive days",
        "Crimson and gold dawn light on Everest's south-west face — a photographer's dream",
      ]}
      bestTime="October and November are peak season with the clearest skies and best photography light. The pre-monsoon window (March–May) is equally good and coincides with expedition season, adding climbers and their equipment to the drama below. Expect temperatures of -10°C to -20°C before dawn year-round; bring a warm down jacket, gloves, and a head torch regardless of season."
      howToGet="Fly Kathmandu–Lukla and trek via Namche Bazaar (2 acclimatisation nights), Tengboche, Dingboche, and Lobuche to Gorak Shep (5,164m). From Gorak Shep, the trail rises steeply northwest up the shoulder of Pumori — roughly 500m of vertical gain over 3–4 km. The upper section involves boulder scrambling. Depart no later than 4 am to reach the summit for sunrise."
      gallery={[
        "https://images.unsplash.com/photo-1575728252059-db39e3f98f27?w=800",
        "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800",
        "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800",
        "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800",
        "https://images.unsplash.com/photo-1529444433747-6e63fd64b7c5?w=800",
        "https://images.unsplash.com/photo-1573165706638-5e37e02c8d20?w=800",
      ]}
      altitudeProfile={[
        { day: 1, label: "Kathmandu", altitude: 1400 },
        { day: 2, label: "Phakding", altitude: 2610 },
        { day: 3, label: "Namche", altitude: 3440 },
        { day: 4, label: "Namche (rest)", altitude: 3440 },
        { day: 5, label: "Tengboche", altitude: 3867 },
        { day: 6, label: "Dingboche", altitude: 4410 },
        { day: 7, label: "Dingboche (rest)", altitude: 4410 },
        { day: 8, label: "Lobuche", altitude: 4940 },
        { day: 9, label: "Gorak Shep", altitude: 5164 },
        { day: 10, label: "Kala Patthar", altitude: 5545 },
      ]}
      mapEmbedUrl="https://maps.google.com/maps?q=Kala+Patthar+Nepal&z=12&output=embed"
      relatedPackages={[
        {
          title: "Everest Base Camp & Kala Patthar Trek",
          href: "/contact-us",
          duration: "14 Days",
          difficulty: "Challenging",
          price: "From $1,490",
          image:
            "https://images.unsplash.com/photo-1575728252059-db39e3f98f27?w=400",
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
          title: "Everest Base Camp",
          href: "/destinations/everest-region/everest-base-camp",
          image:
            "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800",
          description:
            "The legendary 5,364m camp visited the same day as Kala Patthar.",
        },
        {
          title: "Namche Bazaar",
          href: "/destinations/everest-region/namche-bazaar",
          image:
            "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800",
          description:
            "The Sherpa capital and essential acclimatisation stop at 3,440m.",
        },
        {
          title: "Gokyo Lakes",
          href: "/destinations/everest-region/gokyo-lakes",
          image:
            "https://images.unsplash.com/photo-1529444433747-6e63fd64b7c5?w=800",
          description:
            "Turquoise glacial lakes with Gokyo Ri offering a rival Everest panorama.",
        },
      ]}
    />
  );
}
