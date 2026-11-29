import type { ClimbingDetailProps, Departure } from "@/components/shared/ClimbingDetailPage";
export interface PeakPackage extends ClimbingDetailProps { slug: string; }

const BC = [{ label: "Home", href: "/" }, { label: "Peak Climbing", href: "/peak-climbing" }, { label: "Langtang Region", href: "/peak-climbing/langtang-region" }];
const BASE = "/peak-climbing/langtang-region/";
const IMG = (id: string, w = 1200) => `https://images.unsplash.com/${id}?w=${w}&q=80&auto=format&fit=crop`;

const INC = ["Airport transfers in Kathmandu", "2 nights 3-star hotel in Kathmandu with breakfast", "All meals throughout the trek and climb", "Tea-house lodges and tented high camps", "NMA climbing permit for the peak", "Langtang National Park entry and TIMS card", "English-speaking licensed guide and climbing Sherpa", "Porter service (12 kg allowance per trekker)", "All surface transport per itinerary", "Group climbing gear: ropes, crampons, ice axe, harness, helmet, jumar", "Base camp kitchen and mess tents", "First-aid kit, pulse oximeter and emergency oxygen", "Gamow bag on the mountain", "Summit certificate and trekking map", "All taxes and service charges"];
const EXC = ["International airfare", "Nepal visa fee", "Helicopter rescue insurance (mandatory)", "Personal climbing gear (rentable in Kathmandu)", "Personal expenses and tips", "Anything not in cost-includes"];

function deps(price: string): Departure[] {
  return ([ ["March",18,"Available"],["April",5,"Limited"],["April",22,"Available"],["May",8,"Available"],["September",18,"Available"],["October",5,"Available"],["October",22,"Limited"],["November",8,"Available"] ] as [string,number,Departure["status"]][])
    .map(([m,d,s]) => ({ date: `${m} ${d}, 2025`, status: s, price }));
}

/* ── Yala Peak 5,520m ── */
export const yalaPeak: PeakPackage = {
  slug: "yala-peak-climbing",
  heroImage: IMG("photo-1506905925346-21bda4d32df4", 1600),
  heroAlt: "Yala Peak, Langtang valley Nepal",
  badge: "Best for Beginners",
  title: "Yala Peak Climbing (5,520m)",
  tagline: "The most accessible trekking peak in Langtang — a short snow ascent from Kyanjin Gompa with sweeping views of Langtang Lirung.",
  overview: "Yala Peak (5,520m) is the easiest technical summit in the Langtang region and one of the finest first-peak experiences in Nepal. The approach follows the classic Langtang Valley trail from Syabrubesi to Kyanjin Gompa, and the climb itself involves straightforward snow slopes with no vertical sections — purely a matter of fitness and acclimatisation. The summit delivers a 360° panorama of Langtang Lirung (7,246m), Dorje Lakpa, and the Tibetan plateau. At 10 days this is one of the most time-efficient 5,500m summit experiences available.",
  stats: [{ icon: "clock", label: "Duration", value: "10 Days" }, { icon: "mountain", label: "Max Altitude", value: "5,520 m" }, { icon: "users", label: "Group Size", value: "2–12" }, { icon: "difficulty", label: "Difficulty", value: "Easy–Moderate" }, { icon: "start", label: "Starts From", value: "Kathmandu" }],
  highlights: ["Summit Yala Peak (5,520m) with no technical climbing required", "Classic Langtang Valley approach past waterfalls and yak pastures", "Views of Langtang Lirung (7,246m) from the summit", "Kyanjin Gompa — a beautiful 3,870m monastery village", "One of the most time-efficient 5,500m summit experiences in Nepal"],
  itinerary: [
    { day: 1, title: "Arrival in Kathmandu (1,400m)", description: "Airport pick-up, hotel and welcome dinner.", altitude: "1,400 m", meals: "Dinner", accommodation: "Hotel" },
    { day: 2, title: "Drive to Syabrubesi (1,460m)", description: "5–6 hour drive to the Langtang trailhead.", altitude: "1,460 m", distance: "Drive", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 3, title: "Trek to Lama Hotel (2,470m)", description: "Climb through dense forest above the Langtang river gorge.", altitude: "2,470 m", distance: "12 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 4, title: "Trek to Langtang Village (3,430m)", description: "Forest gives way to open yak pastures and the valley widens.", altitude: "3,430 m", distance: "11 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 5, title: "Trek to Kyanjin Gompa (3,870m)", description: "Arrive at the highest settlement in the valley beneath Langtang Lirung.", altitude: "3,870 m", distance: "7 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 6, title: "Acclimatisation — Kyanjin Ri (4,773m)", description: "Acclimatisation hike up Kyanjin Ri for views and altitude gain.", altitude: "4,773 m", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 7, title: "Trek to Yala Base Camp (5,000m)", description: "Move to the base camp beneath Yala Peak. Afternoon climbing briefing.", altitude: "5,000 m", distance: "5 km", meals: "B/L/D", accommodation: "Tented Camp" },
    { day: 8, title: "Summit Yala Peak (5,520m) — descend to Kyanjin", description: "Pre-dawn start up snow slopes to the summit. Return to Kyanjin.", altitude: "5,520 m", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 9, title: "Trek to Syabrubesi — drive to Kathmandu", description: "Long descent to the trailhead and drive back to Kathmandu.", altitude: "1,400 m", distance: "23 km + drive", meals: "B/L/D", accommodation: "Hotel" },
    { day: 10, title: "Final departure", description: "Transfer to airport for onward flight.", altitude: "1,400 m", meals: "Breakfast", accommodation: "—" },
  ],
  includes: INC, excludes: EXC, departures: deps("$1,299 pp"),
  usefulInfo: [
    { title: "Best Season", content: "Spring and autumn. The valley trail is snow-free and the summit slopes are firm in these windows." },
    { title: "Difficulty", content: "The easiest technical peak in Langtang — no vertical sections, just steep snow. Fitness and acclimatisation are the main requirements." },
    { title: "Acclimatisation", content: "The gradual valley ascent and a rest day at Kyanjin Ri provide good preparation. We monitor blood oxygen from 3,500m." },
    { title: "Permits", content: "NMA permit for Yala Peak and Langtang National Park entry are included." },
    { title: "Combining with Naya Kanga", content: "The two peaks can be combined in a 15-day expedition. Ask us about extended itineraries." },
  ],
  faqs: [
    { q: "Is Yala Peak good for beginners?", a: "Yes — it is the most accessible trekking peak in Langtang. No prior climbing experience is needed; we train at base camp." },
    { q: "How close is the drive from Kathmandu?", a: "About 5–6 hours by road to Syabrubesi — much closer than Lukla, making Langtang ideal for those with limited time." },
    { q: "What are the views from the summit?", a: "Langtang Lirung (7,246m) dominates directly north; Dorje Lakpa, Shisha Pangma (Tibet) and the entire Langtang range fill the horizon." },
    { q: "Can I see the peak from Kyanjin Gompa?", a: "Yes — Yala Peak is clearly visible above the valley from Kyanjin, making acclimatisation planning very intuitive." },
    { q: "What gear do I need?", a: "Crampons and ice axe are used on summit day — both provided. Bring warm layers and a good sleeping bag (rentable)." },
  ],
  altitudeProfile: [
    { day: 1, label: "Kathmandu", altitude: 1400 }, { day: 2, label: "Syabrubesi", altitude: 1460 }, { day: 3, label: "Lama Hotel", altitude: 2470 }, { day: 4, label: "Langtang", altitude: 3430 }, { day: 5, label: "Kyanjin", altitude: 3870 }, { day: 6, label: "Kyanjin Ri", altitude: 4773 }, { day: 7, label: "Base Camp", altitude: 5000 }, { day: 8, label: "Summit", altitude: 5520 }, { day: 9, label: "Kathmandu", altitude: 1400 },
  ],
  mapEmbedUrl: "https://maps.google.com/maps?q=Yala+Peak+Langtang+Nepal&z=11&output=embed",
  price: "$1,299", breadcrumb: [...BC],
  relatedPackages: [
    { title: "Naya Kanga Climbing", href: BASE + "naya-kanga-climbing", duration: "14 Days", price: "$1,699", image: IMG("photo-1544735716-392fe2489ffa", 400) },
    { title: "Gangchempo Climbing", href: BASE + "gangchempo-climbing", duration: "16 Days", price: "$2,199", image: IMG("photo-1464822759023-fed622ff2c3b", 400) },
    { title: "Tsergo Ri", href: BASE + "tsergo-ri", duration: "9 Days", price: "$999", image: IMG("photo-1575728252059-db39e3f98f27", 400) },
  ],
};

/* ── Naya Kanga 5,844m ── */
export const nayaKanga: PeakPackage = {
  slug: "naya-kanga-climbing",
  heroImage: IMG("photo-1544735716-392fe2489ffa", 1600),
  heroAlt: "Naya Kanga (Ganja La Chuli) above the Ganja La pass, Langtang Nepal",
  badge: "Technical",
  title: "Naya Kanga Climbing (5,844m)",
  tagline: "A genuine technical challenge above the Ganja La pass — mixed rock and snow at 5,844m with panoramic Langtang views.",
  overview: "Naya Kanga (5,844m), also called Ganja La Chuli, is the most technical trekking peak in the Langtang region. The approach follows the classic Langtang Valley to Kyanjin Gompa, then crosses the challenging Ganja La pass (5,122m) into the Helambu valley before the final summit push. The climb involves a mix of rocky scrambling, snow slopes and a short fixed-rope section near the top. The summit delivers sweeping views of Langtang Lirung, Dorje Lakpa, Shisha Pangma across the border and the deep valleys below.",
  stats: [{ icon: "clock", label: "Duration", value: "14 Days" }, { icon: "mountain", label: "Max Altitude", value: "5,844 m" }, { icon: "users", label: "Group Size", value: "2–10" }, { icon: "difficulty", label: "Difficulty", value: "Challenging" }, { icon: "start", label: "Starts From", value: "Kathmandu" }],
  highlights: ["Summit Naya Kanga (5,844m) — the most technical peak in Langtang", "Cross the wild Ganja La pass (5,122m) between Langtang and Helambu", "Mixed rock and snow climbing with fixed ropes near the summit", "Far fewer trekkers than Everest or Annapurna region peaks", "Views of Langtang Lirung, Dorje Lakpa and Shisha Pangma"],
  itinerary: [
    { day: 1, title: "Arrival in Kathmandu (1,400m)", description: "Airport pick-up, hotel and welcome dinner.", altitude: "1,400 m", meals: "Dinner", accommodation: "Hotel" },
    { day: 2, title: "Drive to Syabrubesi (1,460m)", description: "5–6 hour drive to the Langtang trailhead.", altitude: "1,460 m", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 3, title: "Trek to Lama Hotel (2,470m)", description: "Climb through forest above the Langtang river.", altitude: "2,470 m", distance: "12 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 4, title: "Trek to Langtang Village (3,430m)", description: "Valley opens to yak pastures and mountain views.", altitude: "3,430 m", distance: "11 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 5, title: "Trek to Kyanjin Gompa (3,870m)", description: "Arrive at the highest settlement beneath Langtang Lirung.", altitude: "3,870 m", distance: "7 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 6, title: "Acclimatisation — Kyanjin Ri (4,773m)", description: "Acclimatisation hike for altitude gain and views.", altitude: "4,773 m", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 7, title: "Trek to Naya Kanga Base Camp (4,800m)", description: "Move below the peak. Afternoon climbing briefing.", altitude: "4,800 m", distance: "6 km", meals: "B/L/D", accommodation: "Tented Camp" },
    { day: 8, title: "Move to High Camp (5,300m)", description: "Climb to a high camp on the upper snowfields.", altitude: "5,300 m", meals: "B/L/D", accommodation: "Tented Camp" },
    { day: 9, title: "Summit Naya Kanga (5,844m) — descend to base camp", description: "Pre-dawn start up mixed rock and snow to the summit. Descend to base camp.", altitude: "5,844 m", meals: "B/L/D", accommodation: "Tented Camp" },
    { day: 10, title: "Cross Ganja La (5,122m) to Keldang (4,350m)", description: "Technical pass crossing descending into the Helambu side.", altitude: "4,350 m", distance: "10 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 11, title: "Trek to Tarkeghyang (2,590m)", description: "Descend to the traditional Sherpa village of Tarkeghyang.", altitude: "2,590 m", distance: "14 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 12, title: "Trek to Melamchi Pul Bazaar (870m)", description: "Long descent to the valley floor road access.", altitude: "870 m", distance: "16 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 13, title: "Drive to Kathmandu", description: "2-hour drive back to Kathmandu.", altitude: "1,400 m", meals: "Breakfast", accommodation: "Hotel" },
    { day: 14, title: "Final departure", description: "Transfer to airport for onward flight.", altitude: "1,400 m", meals: "Breakfast", accommodation: "—" },
  ],
  includes: INC, excludes: EXC, departures: deps("$1,699 pp"),
  usefulInfo: [
    { title: "Best Season", content: "Spring and autumn. The Ganja La pass can be heavily loaded with snow in spring — we confirm conditions before departure." },
    { title: "Experience Required", content: "Some prior high-altitude experience above 5,000m and basic crampon skills are recommended. The technical sections are short but require care." },
    { title: "The Ganja La Pass", content: "The Ganja La (5,122m) is a wild and demanding pass. We carry a rope for the steeper sections and cross only in safe conditions." },
    { title: "Acclimatisation", content: "The gradual Langtang Valley ascent and Kyanjin Ri hike prepare you well for the peak and pass." },
    { title: "Permits", content: "NMA permit for Naya Kanga and Langtang National Park entry are included." },
  ],
  faqs: [
    { q: "Is the Ganja La dangerous?", a: "It is a serious pass requiring care — loose rock and sometimes icy terrain. With a good guide and proper kit it is a manageable crossing in good conditions." },
    { q: "Can I skip the Ganja La and return via Langtang?", a: "Yes — if conditions are unsafe we return via the Langtang valley. The Ganja La descent is the most dramatic exit but not mandatory." },
    { q: "How does Naya Kanga compare to Yala Peak?", a: "Naya Kanga is 300m higher, significantly more technical (mixed rock and snow vs pure snow slopes) and involves crossing a challenging pass. It is the region's best intermediate climbing peak." },
    { q: "Is this a good peak after Island Peak?", a: "Yes — Naya Kanga is a natural second peak for someone who has done Island Peak and wants a more technical Langtang objective." },
    { q: "What is the route from base camp to the summit?", a: "From high camp (5,300m) the route follows a snow ridge with rocky sections. The final 100m involves a steeper headwall where we fix a short rope." },
  ],
  altitudeProfile: [
    { day: 1, label: "Kathmandu", altitude: 1400 }, { day: 2, label: "Syabrubesi", altitude: 1460 }, { day: 4, label: "Langtang", altitude: 3430 }, { day: 5, label: "Kyanjin", altitude: 3870 }, { day: 7, label: "Base Camp", altitude: 4800 }, { day: 8, label: "High Camp", altitude: 5300 }, { day: 9, label: "Summit", altitude: 5844 }, { day: 10, label: "Ganja La", altitude: 5122 }, { day: 11, label: "Tarkeghyang", altitude: 2590 }, { day: 13, label: "Kathmandu", altitude: 1400 },
  ],
  mapEmbedUrl: "https://maps.google.com/maps?q=Naya+Kanga+Langtang+Nepal&z=11&output=embed",
  price: "$1,699", breadcrumb: [...BC],
  relatedPackages: [
    { title: "Yala Peak Climbing", href: BASE + "yala-peak-climbing", duration: "10 Days", price: "$1,299", image: IMG("photo-1506905925346-21bda4d32df4", 400) },
    { title: "Gangchempo Climbing", href: BASE + "gangchempo-climbing", duration: "16 Days", price: "$2,199", image: IMG("photo-1464822759023-fed622ff2c3b", 400) },
    { title: "Tsergo Ri", href: BASE + "tsergo-ri", duration: "9 Days", price: "$999", image: IMG("photo-1575728252059-db39e3f98f27", 400) },
  ],
};

/* ── Gangchempo 6,387m ── */
export const gangchempo: PeakPackage = {
  slug: "gangchempo-climbing",
  heroImage: IMG("photo-1464822759023-fed622ff2c3b", 1600),
  heroAlt: "Gangchempo (Fluted Peak) in the Langtang valley, Nepal",
  badge: "Advanced",
  title: "Gangchempo (Fluted Peak) Climbing — 6,387m",
  tagline: "The most dramatic and technical peak in Langtang — steep ice flutes, a 6,387m summit and an epic ridgeline.",
  overview: "Gangchempo (6,387m), dramatically named the Fluted Peak for its ice-fluted summit ridges, is the crown jewel of Langtang climbing. This peak demands confident glacier and steep-ice skills — the approach involves sustained glacier travel and the summit push tackles exposed fluted ice ridges above 6,000m. The reward is extraordinary: Langtang Lirung, Dorje Lakpa, Shisha Pangma and the entire Langtang range spread below the summit in an unobstructed panorama. This 16-day expedition is for experienced mountaineers ready for a serious technical objective close to Kathmandu.",
  stats: [{ icon: "clock", label: "Duration", value: "16 Days" }, { icon: "mountain", label: "Max Altitude", value: "6,387 m" }, { icon: "users", label: "Group Size", value: "2–8" }, { icon: "difficulty", label: "Difficulty", value: "Very Challenging" }, { icon: "start", label: "Starts From", value: "Kathmandu" }],
  highlights: ["Summit Gangchempo (6,387m) — most technical peak in Langtang", "Dramatic fluted ice ridges above 6,000m", "Full Langtang Valley approach for acclimatisation", "Panorama of Langtang Lirung, Dorje Lakpa and Shisha Pangma", "Only 5–6 hour drive from Kathmandu — no domestic flight needed"],
  itinerary: [
    { day: 1, title: "Arrival in Kathmandu (1,400m)", description: "Airport pick-up, hotel and welcome dinner.", altitude: "1,400 m", meals: "Dinner", accommodation: "Hotel" },
    { day: 2, title: "Drive to Syabrubesi (1,460m)", description: "5–6 hour drive to the Langtang trailhead.", altitude: "1,460 m", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 3, title: "Trek to Lama Hotel (2,470m)", description: "Climb through forest above the river.", altitude: "2,470 m", distance: "12 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 4, title: "Trek to Langtang Village (3,430m)", description: "Valley opens beneath the great peaks.", altitude: "3,430 m", distance: "11 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 5, title: "Trek to Kyanjin Gompa (3,870m)", description: "Arrive at the highest settlement.", altitude: "3,870 m", distance: "7 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 6, title: "Acclimatisation — Kyanjin Ri (4,773m)", description: "Acclimatisation hike with views of Gangchempo above.", altitude: "4,773 m", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 7, title: "Trek to Gangchempo Base Camp (4,900m)", description: "Move below the fluted peak with its ice faces in full view.", altitude: "4,900 m", distance: "6 km", meals: "B/L/D", accommodation: "Tented Camp" },
    { day: 8, title: "Acclimatisation at Base Camp", description: "Rest. Ropes fixed on the lower glacier.", altitude: "4,900 m", meals: "B/L/D", accommodation: "Tented Camp" },
    { day: 9, title: "Move to Camp I (5,500m)", description: "Climb the glacier to Camp I on the snowfield.", altitude: "5,500 m", meals: "B/L/D", accommodation: "Tented Camp" },
    { day: 10, title: "Move to High Camp (5,900m)", description: "Climb to high camp beneath the fluted summit headwall.", altitude: "5,900 m", meals: "B/L/D", accommodation: "Tented Camp" },
    { day: 11, title: "Summit Gangchempo (6,387m) — descend to base camp", description: "Early start on the fluted ice ridge to the summit. Full Langtang panorama from the top. Descend to base camp.", altitude: "6,387 m", meals: "B/L/D", accommodation: "Tented Camp" },
    { day: 12, title: "Trek to Kyanjin Gompa (3,870m)", description: "Return to Kyanjin valley for a well-earned rest.", altitude: "3,870 m", distance: "8 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 13, title: "Trek to Lama Hotel (2,470m)", description: "Long descent through the valley.", altitude: "2,470 m", distance: "18 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 14, title: "Trek to Syabrubesi — drive to Kathmandu", description: "Final descent and drive back to Kathmandu.", altitude: "1,400 m", distance: "10 km + drive", meals: "B/L/D", accommodation: "Hotel" },
    { day: 15, title: "Free day in Kathmandu", description: "Sightseeing or shopping in Thamel.", altitude: "1,400 m", meals: "Breakfast", accommodation: "Hotel" },
    { day: 16, title: "Final departure", description: "Transfer to airport for onward flight.", altitude: "1,400 m", meals: "Breakfast", accommodation: "—" },
  ],
  includes: [...INC, "1:1 climbing Sherpa ratio on the summit push"], excludes: EXC, departures: deps("$2,199 pp"),
  usefulInfo: [
    { title: "Best Season", content: "Spring and autumn only. The fluted ice faces require cold, stable conditions." },
    { title: "Experience Required", content: "Previous 6,000m peak experience and confident ice technique are required. This is not a suitable first technical peak." },
    { title: "The Fluted Headwall", content: "The defining challenge — steep fluted ice above 6,000m requiring precise ice-axe and crampon work. We fix rope through the most exposed sections." },
    { title: "Acclimatisation", content: "The Langtang Valley ascent and Kyanjin Ri hike prepare you well. We carry oxygen and a Gamow bag on the mountain." },
    { title: "Permits", content: "NMA Gangchempo permit and Langtang National Park entry are included." },
  ],
  faqs: [
    { q: "Is Gangchempo similar to Singu Chuli?", a: "Both are technical fluted ice peaks at around 6,400m. Gangchempo is in Langtang; Singu Chuli is in the Annapurna Sanctuary. Both require prior 6,000m experience." },
    { q: "No domestic flight needed?", a: "Correct — Langtang is reached by road from Kathmandu in 5–6 hours, making this a great option for those avoiding mountain flights." },
    { q: "What is the success rate?", a: "Weather and ice conditions are the main variables. With good preparation and stable weather, the peak is very achievable." },
    { q: "Can I combine with Yala or Naya Kanga?", a: "Adding Yala Peak is possible with extra days. Gangchempo and Naya Kanga combined would be a very demanding two-peak expedition." },
    { q: "What gear is most critical?", a: "Sharp crampons, a reliable ice axe, harness, and a high-quality down suit. We provide technical hardware; bring or rent the personal items." },
  ],
  altitudeProfile: [
    { day: 1, label: "Kathmandu", altitude: 1400 }, { day: 2, label: "Syabrubesi", altitude: 1460 }, { day: 4, label: "Langtang", altitude: 3430 }, { day: 5, label: "Kyanjin", altitude: 3870 }, { day: 7, label: "Base Camp", altitude: 4900 }, { day: 9, label: "Camp I", altitude: 5500 }, { day: 10, label: "High Camp", altitude: 5900 }, { day: 11, label: "Summit", altitude: 6387 }, { day: 12, label: "Kyanjin", altitude: 3870 }, { day: 14, label: "Kathmandu", altitude: 1400 },
  ],
  mapEmbedUrl: "https://maps.google.com/maps?q=Gangchempo+Langtang+Nepal&z=11&output=embed",
  price: "$2,199", breadcrumb: [...BC],
  relatedPackages: [
    { title: "Naya Kanga Climbing", href: BASE + "naya-kanga-climbing", duration: "14 Days", price: "$1,699", image: IMG("photo-1544735716-392fe2489ffa", 400) },
    { title: "Yala Peak Climbing", href: BASE + "yala-peak-climbing", duration: "10 Days", price: "$1,299", image: IMG("photo-1506905925346-21bda4d32df4", 400) },
    { title: "Tsergo Ri", href: BASE + "tsergo-ri", duration: "9 Days", price: "$999", image: IMG("photo-1575728252059-db39e3f98f27", 400) },
  ],
};

/* ── Tsergo Ri 4,984m ── */
export const tsergoRi: PeakPackage = {
  slug: "tsergo-ri",
  heroImage: IMG("photo-1575728252059-db39e3f98f27", 1600),
  heroAlt: "Tsergo Ri viewpoint above Kyanjin, Langtang Nepal",
  badge: "Viewpoint",
  title: "Tsergo Ri (4,984m)",
  tagline: "A non-technical high viewpoint above Kyanjin Gompa — a 360° panorama of the entire Langtang range for any fit trekker.",
  overview: "Tsergo Ri (4,984m) is a broad, flat-topped viewpoint rising above Kyanjin Gompa in the Langtang Valley. It requires no technical climbing whatsoever — just fitness and acclimatisation — and delivers one of the finest 360° Himalayan panoramas in the region: Langtang Lirung, Dorje Lakpa, Yala Peak, Shisha Pangma across the border and the entire glaciated upper valley. It is an ideal objective for trekkers wanting to push to nearly 5,000m without committing to a full climbing expedition, and can be done as a day hike from Kyanjin in a single long day.",
  stats: [{ icon: "clock", label: "Duration", value: "9 Days" }, { icon: "mountain", label: "Max Altitude", value: "4,984 m" }, { icon: "users", label: "Group Size", value: "2–16" }, { icon: "difficulty", label: "Difficulty", value: "Moderate" }, { icon: "start", label: "Starts From", value: "Kathmandu" }],
  highlights: ["Reach 4,984m without any technical climbing", "360° panorama: Langtang Lirung, Dorje Lakpa, Shisha Pangma and Ganesh Himal", "One of the finest viewpoints in the entire Langtang region", "Classic Langtang Valley approach past waterfalls and yak pastures", "Short and efficient itinerary — ideal for time-limited travellers"],
  itinerary: [
    { day: 1, title: "Arrival in Kathmandu (1,400m)", description: "Airport pick-up, hotel and welcome dinner.", altitude: "1,400 m", meals: "Dinner", accommodation: "Hotel" },
    { day: 2, title: "Drive to Syabrubesi (1,460m)", description: "5–6 hour drive to the Langtang trailhead.", altitude: "1,460 m", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 3, title: "Trek to Lama Hotel (2,470m)", description: "Climb through forest above the Langtang river.", altitude: "2,470 m", distance: "12 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 4, title: "Trek to Langtang Village (3,430m)", description: "Valley opens beneath the great peaks.", altitude: "3,430 m", distance: "11 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 5, title: "Trek to Kyanjin Gompa (3,870m)", description: "Arrive at Kyanjin, the base for Tsergo Ri.", altitude: "3,870 m", distance: "7 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 6, title: "Hike Tsergo Ri (4,984m) — return to Kyanjin", description: "Long day hike to the summit plateau. Full 360° panorama of the Langtang range. Return to Kyanjin.", altitude: "4,984 m", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 7, title: "Trek to Lama Hotel (2,470m)", description: "Descent back through the valley.", altitude: "2,470 m", distance: "18 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 8, title: "Trek to Syabrubesi — drive to Kathmandu", description: "Final trekking stage and drive back to Kathmandu.", altitude: "1,400 m", distance: "10 km + drive", meals: "B/L/D", accommodation: "Hotel" },
    { day: 9, title: "Final departure", description: "Transfer to airport for onward flight.", altitude: "1,400 m", meals: "Breakfast", accommodation: "—" },
  ],
  includes: INC, excludes: EXC, departures: deps("$999 pp"),
  usefulInfo: [
    { title: "Best Season", content: "Spring and autumn. The summit plateau is clear of snow in these seasons." },
    { title: "Difficulty", content: "No technical climbing — just a long, steep hike. Good fitness and two nights at Kyanjin Gompa for acclimatisation are the main requirements." },
    { title: "Acclimatisation", content: "We recommend arriving at Kyanjin on Day 5 and spending one night before the Tsergo Ri hike, ensuring adequate acclimatisation before the final 1,100m ascent." },
    { title: "What to Bring", content: "Warm layers, waterproof jacket, good boots and poles. No special gear is needed." },
    { title: "Combining with Yala Peak", content: "Adding Yala Peak extends the trip to 12 days and gives a true summit experience alongside the viewpoint hike." },
  ],
  faqs: [
    { q: "Is this a climb or a hike?", a: "A hike — no ropes, crampons or technical equipment needed. It is a strenuous day walk to nearly 5,000m." },
    { q: "How long is the summit day?", a: "About 7–8 hours round trip from Kyanjin Gompa — a long but non-technical day at altitude." },
    { q: "What is the summit view like?", a: "One of the most expansive in the Langtang region: Langtang Lirung fills the northern horizon, Dorje Lakpa and Shisha Pangma are visible across the Tibetan border, and the entire glaciated valley spreads below." },
    { q: "Can I do this as part of a Langtang Valley Trek?", a: "Yes — Tsergo Ri is a natural add-on to any Langtang Valley trek. We can build it into your itinerary." },
    { q: "Is Tsergo Ri safe in spring?", a: "Yes — the trail is snow-free by April. Early October has the clearest skies and best photography light." },
  ],
  altitudeProfile: [
    { day: 1, label: "Kathmandu", altitude: 1400 }, { day: 2, label: "Syabrubesi", altitude: 1460 }, { day: 3, label: "Lama Hotel", altitude: 2470 }, { day: 4, label: "Langtang", altitude: 3430 }, { day: 5, label: "Kyanjin", altitude: 3870 }, { day: 6, label: "Tsergo Ri", altitude: 4984 }, { day: 7, label: "Lama Hotel", altitude: 2470 }, { day: 8, label: "Kathmandu", altitude: 1400 },
  ],
  mapEmbedUrl: "https://maps.google.com/maps?q=Tsergo+Ri+Langtang+Nepal&z=11&output=embed",
  price: "$999", breadcrumb: [...BC],
  relatedPackages: [
    { title: "Yala Peak Climbing", href: BASE + "yala-peak-climbing", duration: "10 Days", price: "$1,299", image: IMG("photo-1506905925346-21bda4d32df4", 400) },
    { title: "Naya Kanga Climbing", href: BASE + "naya-kanga-climbing", duration: "14 Days", price: "$1,699", image: IMG("photo-1544735716-392fe2489ffa", 400) },
    { title: "Gangchempo Climbing", href: BASE + "gangchempo-climbing", duration: "16 Days", price: "$2,199", image: IMG("photo-1464822759023-fed622ff2c3b", 400) },
  ],
};

/* ── Langtang Lirung Expedition 7,246m ── */
export const langtangLirung: PeakPackage = {
  slug: "langtang-lirung-expedition",
  heroImage: IMG("photo-1529444433747-6e63fd64b7c5", 1600),
  heroAlt: "Langtang Lirung (7,246m) above the Langtang valley, Nepal",
  badge: "Full Expedition",
  title: "Langtang Lirung Expedition (7,246m)",
  tagline: "The dominant peak of the Langtang valley — a serious 7,000m expedition demanding full mountaineering experience and expert high-altitude support.",
  overview: "Langtang Lirung (7,246m) is the highest peak in the Langtang Himalaya and a serious mountaineering objective. The normal route ascends the South Face via multiple high camps and involves sustained glacier travel, steep ice and exposed ridges. The mountain's complex face presents significant objective hazard and demands an experienced team with full expedition infrastructure. For qualified mountaineers, the approach through the beautiful Langtang Valley combined with the technical challenge of a 7,000m peak makes this one of the most compelling expeditions accessible from Kathmandu.",
  stats: [{ icon: "clock", label: "Duration", value: "35 Days" }, { icon: "mountain", label: "Max Altitude", value: "7,246 m" }, { icon: "users", label: "Group Size", value: "2–6" }, { icon: "difficulty", label: "Difficulty", value: "Expert Only" }, { icon: "start", label: "Starts From", value: "Kathmandu" }],
  highlights: ["Langtang Lirung (7,246m) — highest peak in the Langtang Himalaya", "Full expedition: multiple high camps, fixed ropes and summit push above 7,000m", "Beautiful Langtang Valley approach — only 5–6 hours from Kathmandu by road", "Expert climbing Sherpa team at 1:1 ratio", "One of the most accessible 7,000m peaks from the Nepali capital"],
  itinerary: [
    { day: 1, title: "Arrival in Kathmandu (1,400m)", description: "Airport pick-up, hotel and expedition briefing.", altitude: "1,400 m", meals: "Dinner", accommodation: "Hotel" },
    { day: 2, title: "Permits and final preparation", description: "Permit collection, gear check and logistics finalisation.", altitude: "1,400 m", meals: "Breakfast", accommodation: "Hotel" },
    { day: 3, title: "Drive to Syabrubesi (1,460m)", description: "5–6 hour drive to the Langtang trailhead.", altitude: "1,460 m", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 4, title: "Trek to Langtang Village (3,430m)", description: "Trek through forest and open valley.", altitude: "3,430 m", distance: "21 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 5, title: "Trek to Kyanjin Gompa (3,870m)", description: "Arrive at the highest settlement beneath the peak.", altitude: "3,870 m", distance: "7 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 6, title: "Acclimatisation — Kyanjin Ri (4,773m)", description: "Acclimatisation hike for altitude adaptation.", altitude: "4,773 m", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 7, title: "Trek to Langtang Lirung Base Camp (4,900m)", description: "Establish base camp below the South Face.", altitude: "4,900 m", distance: "7 km", meals: "B/L/D", accommodation: "Tented Camp" },
    { day: 8, title: "Base Camp rest and further acclimatisation", description: "Rest, observe the route and prepare gear.", altitude: "4,900 m", meals: "B/L/D", accommodation: "Tented Camp" },
    { day: 9, title: "Establish Camp I (5,600m)", description: "Fix ropes on the lower glacier and establish Camp I.", altitude: "5,600 m", meals: "B/L/D", accommodation: "Tented Camp" },
    { day: 10, title: "Return to base camp (rotation)", description: "Rotation descent for acclimatisation.", altitude: "4,900 m", meals: "B/L/D", accommodation: "Tented Camp" },
    { day: 11, title: "Establish Camp II (6,200m)", description: "Second rotation up to Camp II.", altitude: "6,200 m", meals: "B/L/D", accommodation: "Tented Camp" },
    { day: 12, title: "Return to base camp", description: "Rotation back to base camp to rest.", altitude: "4,900 m", meals: "B/L/D", accommodation: "Tented Camp" },
    { day: 13, title: "Rest at base camp (2 days)", description: "Rest and weather assessment.", altitude: "4,900 m", meals: "B/L/D", accommodation: "Tented Camp" },
    { day: 15, title: "Establish Camp III (6,700m)", description: "Push to the high camp.", altitude: "6,700 m", meals: "B/L/D", accommodation: "Tented Camp" },
    { day: 16, title: "Summit Langtang Lirung (7,246m) — descend to Camp II", description: "Summit day. The final 500m involves exposed ridge and mixed terrain.", altitude: "7,246 m", meals: "B/L/D", accommodation: "Tented Camp" },
    { day: 17, title: "Descend to base camp", description: "Full descent to base camp.", altitude: "4,900 m", meals: "B/L/D", accommodation: "Tented Camp" },
    { day: 20, title: "Trek to Syabrubesi — drive to Kathmandu", description: "Return trek and drive to Kathmandu (buffer days 18–19 for weather).", altitude: "1,400 m", meals: "B/L/D", accommodation: "Hotel" },
    { day: 35, title: "Final departure", description: "Transfer to airport (days 21–34 are contingency and expedition buffer days).", altitude: "1,400 m", meals: "Breakfast", accommodation: "—" },
  ],
  includes: [...INC, "Full expedition equipment: high-altitude tents, cooking equipment, supplemental oxygen and masks at high camps", "1:1 climbing Sherpa ratio on all high camps and summit push"], excludes: [...EXC, "Supplemental oxygen above 7,000m (available at cost)"],
  departures: deps("$12,500 pp"),
  usefulInfo: [
    { title: "Best Season", content: "Spring (April–May) for the main summit window. Some autumn (October) attempts are possible but conditions are less reliable." },
    { title: "Experience Required", content: "Full 7,000m expedition experience with multiple 6,000m peaks and high-altitude glacier and ice climbing. This is not a trekking-peak expedition." },
    { title: "Objective Hazard", content: "Langtang Lirung's South Face carries significant serac and ice-fall hazard. All ascent and descent is done as quickly as safely possible to minimise exposure." },
    { title: "Permits", content: "NMA expedition permit for Langtang Lirung (permit fee is additional and varies by season) and Langtang National Park entry are arranged by us." },
    { title: "Contact Us", content: "Given the complexity of this expedition, we strongly recommend contacting us directly for a customised proposal, timeline and cost breakdown." },
  ],
  faqs: [
    { q: "Is this a commercial expedition?", a: "We run small, guided semi-commercial expeditions with an experienced high-altitude guide team. Full bespoke private expeditions are also available." },
    { q: "What oxygen systems do you use?", a: "We use standard summit oxygen systems (Summit Oxygen or Poisk) at Camp III and above. The cost of oxygen bottles is separate and quoted per person." },
    { q: "How many Sherpas per climber?", a: "A 1:1 ratio of climbing Sherpa to client for all high-camp and summit work." },
    { q: "What is the main route?", a: "The South Face route via a series of snow and ice ramps — the standard commercial route on the mountain." },
    { q: "Can I join an existing team?", a: "Yes — we sometimes have spaces on shared expeditions. Contact us with your CV and experience." },
  ],
  altitudeProfile: [
    { day: 1, label: "Kathmandu", altitude: 1400 }, { day: 3, label: "Syabrubesi", altitude: 1460 }, { day: 4, label: "Langtang", altitude: 3430 }, { day: 5, label: "Kyanjin", altitude: 3870 }, { day: 7, label: "Base Camp", altitude: 4900 }, { day: 9, label: "Camp I", altitude: 5600 }, { day: 11, label: "Camp II", altitude: 6200 }, { day: 15, label: "Camp III", altitude: 6700 }, { day: 16, label: "Summit", altitude: 7246 }, { day: 17, label: "Base Camp", altitude: 4900 }, { day: 20, label: "Kathmandu", altitude: 1400 },
  ],
  mapEmbedUrl: "https://maps.google.com/maps?q=Langtang+Lirung+Nepal&z=11&output=embed",
  price: "$12,500", breadcrumb: [...BC],
  relatedPackages: [
    { title: "Gangchempo Climbing", href: BASE + "gangchempo-climbing", duration: "16 Days", price: "$2,199", image: IMG("photo-1464822759023-fed622ff2c3b", 400) },
    { title: "Naya Kanga Climbing", href: BASE + "naya-kanga-climbing", duration: "14 Days", price: "$1,699", image: IMG("photo-1544735716-392fe2489ffa", 400) },
    { title: "Yala Peak Climbing", href: BASE + "yala-peak-climbing", duration: "10 Days", price: "$1,299", image: IMG("photo-1506905925346-21bda4d32df4", 400) },
  ],
};

export const LANGTANG_PEAKS: PeakPackage[] = [yalaPeak, nayaKanga, gangchempo, tsergoRi, langtangLirung];
export function getLangtangPeak(slug: string) { return LANGTANG_PEAKS.find(p => p.slug === slug); }
