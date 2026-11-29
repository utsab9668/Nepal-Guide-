import RegionListingPage from "@/components/shared/RegionListingPage";
import { getPageContent } from "@/lib/page-content";
export const dynamic = "force-dynamic";

export const metadata = {
  title: "Day Tours Nepal",
  description: "One-day tours from Kathmandu and Pokhara — temple tours, village hikes, scenic flights, and adventure day trips.",
};

const cards = [
  {
    title: "Kathmandu Temple Tour",
    href: "/contact-us",
    image: "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=800",
    badge: "Most Popular",
    description: "Visit Pashupatinath, Boudhanath, Swayambhunath, and Patan Durbar Square in one full day with a licensed cultural guide.",
    stats: [{ label: "Duration", value: "Full Day" }, { label: "From", value: "USD 45" }],
  },
  {
    title: "Mountain Scenic Flight",
    href: "/contact-us",
    image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800",
    badge: "Breathtaking",
    description: "A 1-hour morning flight from Kathmandu or Pokhara — fly alongside Everest, Annapurna, and the entire Himalayan arc from a window seat.",
    stats: [{ label: "Duration", value: "1 Hour" }, { label: "From", value: "USD 170" }],
  },
  {
    title: "Nagarkot Sunrise Hike",
    href: "/contact-us",
    image: "https://images.unsplash.com/photo-1575728252059-db39e3f98f27?w=800",
    description: "Drive to Nagarkot at dawn and hike the ridge trail for a panoramic sunrise over the Himalayas — over 20 peaks including Everest on a clear day.",
    stats: [{ label: "Duration", value: "Half Day" }, { label: "Start", value: "5:00 AM" }],
  },
  {
    title: "Dhulikhel & Namobuddha",
    href: "/contact-us",
    image: "https://images.unsplash.com/photo-1573165706638-5e37e02c8d20?w=800",
    description: "Drive to the Himalayan viewpoint town of Dhulikhel then hike through rice terraces to Namobuddha — one of the most sacred Buddhist sites in Nepal.",
    stats: [{ label: "Duration", value: "Full Day" }],
  },
  {
    title: "Pokhara Lakeside & Sarangkot",
    href: "/contact-us",
    image: "https://images.unsplash.com/photo-1565073182887-6bcefbe225b1?w=800",
    description: "Early morning Sarangkot sunrise over Annapurna and Machhapuchhre, followed by Phewa Lake boating and the World Peace Pagoda.",
    stats: [{ label: "Duration", value: "Full Day" }],
  },
  {
    title: "Bhaktapur & Pottery Village",
    href: "/contact-us",
    image: "https://images.unsplash.com/photo-1529444433747-6e63fd64b7c5?w=800",
    description: "Spend a day in Nepal's best-preserved medieval city — explore the Durbar Square, 55-window palace, Pottery Square, and try traditional Juju Dhau yoghurt.",
    stats: [{ label: "Duration", value: "Full Day" }, { label: "From", value: "USD 40" }],
  },
  {
    title: "Chandragiri Cable Car & Temple",
    href: "/contact-us",
    image: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800",
    description: "A scenic cable car ride from Kathmandu's west ring road to the Chandragiri hilltop (2,551m) with 360° Himalayan views and an ancient Balachumki temple.",
    stats: [{ label: "Duration", value: "Half Day" }],
  },
  {
    title: "Rafting Day Trip — Trishuli",
    href: "/contact-us",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800",
    badge: "Adventure",
    description: "A thrilling one-day white-water rafting trip on the Trishuli River — Grade 3–4 rapids, riverside beaches, and jungle gorge scenery.",
    stats: [{ label: "Duration", value: "Full Day" }, { label: "Grade", value: "3–4" }],
  },
];

export default async function DayToursPage() {
  const cms = await getPageContent("tours-day");
  return (
    <RegionListingPage
      heroImage="https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=1600"
      heroAlt="Day tours Nepal"
      eyebrow="Day Adventures"
      heading="Day Tours"
      subheading="One day, one adventure — the best of Nepal's temples, viewpoints, villages, and outdoor experiences from Kathmandu or Pokhara."
      intro="Not every adventure needs two weeks. Our day tours are perfect for acclimatisation days between treks, travellers with limited time, or those exploring Nepal for the first time. All tours include private transport, licensed guide, entry fees, and lunch where applicable."
      cards={cards}
      adminHeroImage={cms.heroImage}
      adminGallery={cms.galleryImages} adminHeading={cms.heading} adminSubheading={cms.subheading} adminIntro={cms.intro} adminSections={cms.customSections}
    />
  );
}
