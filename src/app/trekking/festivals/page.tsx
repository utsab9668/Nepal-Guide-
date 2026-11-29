import RegionListingPage from "@/components/shared/RegionListingPage";
import { getPageContent } from "@/lib/page-content";
export const dynamic = "force-dynamic";

export const metadata = {
  title: "Nepal Festival Treks",
  description:
    "Time your trek to coincide with Nepal's extraordinary festivals — Mani Rimdu, Yartung, Tihar, and more. Culture and mountains combined in one unforgettable journey.",
};

const cards = [
  {
    title: "Mani Rimdu Festival Trek",
    href: "/contact-us",
    image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800",
    description:
      "Mani Rimdu is a vibrant three-day Buddhist festival celebrated at Tengboche Monastery in the Khumbu, featuring masked dances, monastic ceremonies, and blessings for mountaineers. Timing the classic EBC trek for October or November allows trekkers to witness this extraordinary event in one of the world's most dramatic settings.",
    badge: "Oct–Nov",
    stats: "14 Days",
  },
  {
    title: "Yartung Horse Festival Mustang",
    href: "/contact-us",
    image: "https://images.unsplash.com/photo-1575728252059-db39e3f98f27?w=800",
    description:
      "The Yartung Festival in Muktinath and Lo Manthang marks the end of the summer harvest with horse races, archery, and masked dances rooted in ancient Tibetan tradition. Combining the festival with a Mustang trek in August creates a rare cultural encounter in one of Nepal's most restricted and otherworldly landscapes.",
    badge: "August",
    stats: "14 Days",
  },
  {
    title: "Tiji Festival Upper Mustang",
    href: "/contact-us",
    image: "https://images.unsplash.com/photo-1565073182887-6bcefbe225b1?w=800",
    description:
      "The Tiji Festival in Lo Manthang is Upper Mustang's most spectacular event, a three-day ritual of masked dances re-enacting the defeat of a demon threatening the kingdom. Held in May within the ancient walled capital, it draws visitors from across the world and coincides with ideal pre-monsoon trekking conditions.",
    badge: "May",
    stats: "14 Days",
  },
  {
    title: "Tihar & Dashain Kathmandu Valley",
    href: "/contact-us",
    image: "https://images.unsplash.com/photo-1529444433747-6e63fd64b7c5?w=800",
    description:
      "October brings Nepal's two greatest Hindu festivals — Dashain and Tihar — filling Kathmandu's streets and hill villages with lights, kites, music, and family celebration. Combining a Himalayan trek with arrival in the Kathmandu Valley during this period offers trekkers an extraordinary cultural immersion alongside their mountain experience.",
    badge: "October",
    stats: "10 Days",
  },
  {
    title: "Sherpa Culture Trek",
    href: "/contact-us",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800",
    description:
      "The Sherpa Culture Trek explores the Khumbu's monastery circuit through Thame, Rimijung, and Tengboche, visiting active gompa communities and meeting monks who have dedicated their lives to Tibetan Buddhist practice. Available year-round, it is ideal for travellers more interested in spiritual and cultural discovery than summit-focused itineraries.",
    badge: "Year-round",
    stats: "12 Days",
  },
  {
    title: "Tamang New Year Trek",
    href: "/contact-us",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800",
    description:
      "The Tamang New Year, known as Sonam Lhosar, falls in February and is celebrated with traditional music, dance, and feasting in Tamang villages across the Langtang and Helambu regions. A winter trek timed for Lhosar offers a rare window into Tamang cultural life with far fewer crowds on the trail.",
    badge: "February",
    stats: "8 Days",
  },
];

export default async function FestivalTrekkingPage() {
  const cms = await getPageContent("trekking-festivals");
  return (
    <RegionListingPage
      heroImage="https://images.unsplash.com/photo-1573165706638-5e37e02c8d20?w=1600"
      heroAlt="Nepal Festival Treks"
      eyebrow="Culture & Mountains"
      heading="Festival Treks"
      subheading="Time your trek to coincide with Nepal's extraordinary festivals — Mani Rimdu, Yartung, Tihar, and more."
      cards={cards}
      adminHeroImage={cms.heroImage}
      adminGallery={cms.galleryImages} adminHeading={cms.heading} adminSubheading={cms.subheading} adminIntro={cms.intro} adminSections={cms.customSections}
    />
  );
}
