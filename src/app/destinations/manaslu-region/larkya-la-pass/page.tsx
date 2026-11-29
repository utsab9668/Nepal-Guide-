import PlaceInfoPage from "@/components/shared/PlaceInfoPage";

export const metadata = {
  title: "Larkya La Pass — Manaslu Region",
  description:
    "Larkya La at 5,160m is the high glaciated pass at the heart of the Manaslu Circuit — a demanding one-day glacier crossing with views of Himlung, Cheo Himal, and the Annapurna range.",
};

export default function LarkyaLaPassPage() {
  return (
    <PlaceInfoPage
      heroImage="https://images.unsplash.com/photo-1575728252059-db39e3f98f27?w=1600"
      heroAlt="Larkya La Pass at 5,160m with glaciers and Himlung peak, Manaslu Region Nepal"
      breadcrumb={[
        { label: "Destinations", href: "/destinations" },
        { label: "Manaslu Region", href: "/destinations/manaslu-region" },
      ]}
      name="Larkya La Pass"
      tagline="The Glaciated Heart of the Manaslu Circuit"
      description="Larkya La (5,160m) is the crux of the Manaslu Circuit — a high glaciated pass between the Buri Gandaki valley and the Marsyangdi valley that takes a full day to cross, beginning before dawn from Larkya Phedi (4,460m). The crossing traverses boulder fields, a glacial plateau, and the final steep shale slope to the pass, rewarding with views of Himlung Himal (7,126m), Cheo Himal (6,820m), Kang Guru (6,981m), and the Annapurna range on the southern horizon."
      fullDescription="The pass crossing is considered one of the finest in Nepal, combining genuine high-altitude challenge with spectacular scenery. From the pass summit, the descent toward Bhimthang drops sharply through moraine and rocky terrain before levelling onto the broad meadow of Bhimthang (3,590m) — a beautiful campsite backed by Manaslu's south face. The entire crossing from Larkya Phedi to Bhimthang takes 8–10 hours, making it one of the longest single-day stages on any Nepal circuit trek. The pass is typically open from late September to early December and from mid-March to May; conditions can change rapidly with new snowfall."
      stats={[
        { label: "Altitude", value: "5,160 m" },
        { label: "Best Season", value: "Oct–Nov, Mar–May" },
        { label: "Crossing Time", value: "8–10 Hours (Larkya Phedi to Bhimthang)" },
        { label: "Start Point", value: "Larkya Phedi, 4,460 m" },
      ]}
      highlights={[
        "Himlung Himal (7,126m) and Kang Guru (6,981m) viewpoint at the pass summit",
        "Full-day glacier crossing — one of the most demanding and rewarding in the Himalaya",
        "Bhimthang meadow (3,590m) — a beautiful camp with views of Manaslu's south face",
        "Glacial plateau section — snow and ice underfoot, crampons recommended in early season",
        "Pre-dawn alpine start from Larkya Phedi with starfield views from above 4,500m",
        "Connecting two major river systems — the Buri Gandaki and the Marsyangdi",
      ]}
      bestTime="October is widely considered the best month: snow from the previous winter has been compacted and cleared, weather windows are reliable, and the views are sharp. November is also excellent but cold nights at Larkya Phedi can reach -15°C. April and May are the spring alternative — the pass re-opens as winter snow melts. Crampons and an ice axe are strongly recommended in early season (March–April) when the glacier surface may be icy."
      howToGet="The Larkya La is reached exclusively via the Manaslu Circuit — either from the east (Soti Khola, up the Buri Gandaki) or from the west (Besisahar, up the Marsyangdi). The standard approach from the east passes Samagaon and crosses to Larkya Phedi via Dharamsala. The restricted-area permit (MCAP + Restricted Area Permit) and a licensed guide are mandatory. No solo trekking is permitted on the Manaslu Circuit."
      gallery={[
        "https://images.unsplash.com/photo-1575728252059-db39e3f98f27?w=800",
        "https://images.unsplash.com/photo-1529444433747-6e63fd64b7c5?w=800",
        "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800",
        "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800",
        "https://images.unsplash.com/photo-1573165706638-5e37e02c8d20?w=800",
        "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800",
      ]}
      relatedPackages={[
        {
          title: "Manaslu Circuit Trek",
          href: "/contact-us",
          duration: "16 Days",
          difficulty: "Strenuous",
          price: "From $1,790",
          image:
            "https://images.unsplash.com/photo-1575728252059-db39e3f98f27?w=400",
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
            "The full 14–18 day wilderness circuit that includes the Larkya La crossing.",
        },
        {
          title: "Manaslu Base Camp",
          href: "/destinations/manaslu-region/manaslu-base-camp",
          image:
            "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800",
          description:
            "The 4,800m base camp on Manaslu's northeast face, reached from Samagaon.",
        },
        {
          title: "Tsum Valley",
          href: "/destinations/manaslu-region/tsum-valley",
          image:
            "https://images.unsplash.com/photo-1573165706638-5e37e02c8d20?w=800",
          description:
            "The hidden Buddhist valley branching off the lower Manaslu Circuit.",
        },
      ]}
    />
  );
}
