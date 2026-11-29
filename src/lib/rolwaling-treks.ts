import type { ClimbingDetailProps, Departure } from "@/components/shared/ClimbingDetailPage";
export interface TrekPackage extends ClimbingDetailProps { slug: string; }

const BC = [{ label: "Home", href: "/" }, { label: "Trekking", href: "/trekking" }, { label: "Rolwaling Region", href: "/trekking/rolwaling-region" }];
const BASE = "/trekking/rolwaling-region/";
const IMG = (id: string, w = 1200) => `https://images.unsplash.com/${id}?w=${w}&q=80&auto=format&fit=crop`;

const INC = ["Airport transfers", "2 nights 3-star hotel in Kathmandu with breakfast", "All meals throughout", "Tea-house lodges and tented camps on remote sections", "Licensed trekking guide", "Porter service", "Gaurishankar Conservation Area permit and TIMS", "All surface transport", "First-aid kit", "Trekking map", "All taxes"];
const EXC = ["International airfare", "Nepal visa", "Rescue insurance", "Personal expenses and tips", "Anything not in cost-includes"];
function deps(price: string): Departure[] {
  return ([["March",22,"Available"],["April",10,"Limited"],["April",28,"Available"],["May",12,"Available"],["September",22,"Available"],["October",10,"Available"],["October",28,"Limited"],["November",12,"Available"]] as [string,number,Departure["status"]][]).map(([m,d,s]) => ({ date: `${m} ${d}, 2025`, status: s, price }));
}

export const rolwalingValley: TrekPackage = {
  slug: "rolwaling-valley-trek",
  heroImage: IMG("photo-1464822759023-fed622ff2c3b", 1600), heroAlt: "Rolwaling Valley trek Nepal",
  badge: "Wild & Remote", title: "Rolwaling Valley Trek", tagline: "One of Nepal's wildest and least-visited valleys — 14 days through rhododendron forest and glacial scenery to Na (4,180m) with views of Gauri Shankar.",
  overview: "The Rolwaling Valley is one of Nepal's most remote and pristine trekking corridors, running deep into the Gaurishankar Conservation Area along the Rolwaling river to the summer grazing settlement of Na at 4,180m. The approach from Dolakha passes through dense rhododendron and mixed forest, traditional village architecture and the towering walls of the valley beneath Gauri Shankar (7,134m) and the Rolwaling peaks. With virtually no crowds and a genuine end-of-the-world remoteness, this 14-day trek is one of the finest wilderness experiences available in Nepal.",
  stats: [
    { icon: "clock", label: "Duration", value: "14 Days" },
    { icon: "mountain", label: "Max Altitude", value: "4,580 m" },
    { icon: "users", label: "Group Size", value: "2–12" },
    { icon: "difficulty", label: "Difficulty", value: "Moderate–Hard" },
    { icon: "start", label: "Starts From", value: "Kathmandu" },
  ],
  highlights: ["One of Nepal's wildest and least-visited trekking valleys", "Gauri Shankar (7,134m) and the Rolwaling peaks throughout the route", "Tsho Rolpa glacial lake (4,580m) — one of Nepal's most dramatic moraine lakes", "Beding and Na — traditional villages rarely visited by western trekkers", "Dense rhododendron and mixed forest on the approach"],
  itinerary: [
    { day: 1, title: "Arrival in Kathmandu (1,400m)", description: "Airport pick-up, hotel and welcome dinner.", altitude: "1,400 m", meals: "Dinner", accommodation: "Hotel" },
    { day: 2, title: "Drive to Dolakha / Charikot (1,850m)", description: "5–6 hour drive east to the trailhead.", altitude: "1,850 m", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 3, title: "Trek to Simigaon (2,000m)", description: "Begin the Rolwaling trail through forest and farmland.", altitude: "2,000 m", distance: "12 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 4, title: "Trek to Dongang / Shakpa (2,350m)", description: "Continue up the Rolwaling river valley.", altitude: "2,350 m", distance: "13 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 5, title: "Trek to Beding (3,700m)", description: "Enter the upper Rolwaling valley and reach the highest village, Beding.", altitude: "3,700 m", distance: "14 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 6, title: "Acclimatisation in Beding", description: "Rest with an acclimatisation hike above the village to view the glacier.", altitude: "3,700 m", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 7, title: "Trek to Na (4,180m)", description: "Move to the high summer grazing settlement of Na.", altitude: "4,180 m", distance: "7 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 8, title: "Hike to Tsho Rolpa glacial lake (4,580m)", description: "Trek to the stunning Tsho Rolpa glacial lake — one of Nepal's most dramatic landscapes.", altitude: "4,580 m", distance: "9 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 9, title: "Trek to Beding (3,700m)", description: "Return to Beding.", altitude: "3,700 m", distance: "7 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 10, title: "Trek to Dongang (2,350m)", description: "Begin the descent.", altitude: "2,350 m", distance: "14 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 11, title: "Trek to Simigaon (2,000m)", description: "Continue descent.", altitude: "2,000 m", distance: "13 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 12, title: "Trek to Dolakha — drive to Kathmandu", description: "Complete the trek and drive back.", altitude: "1,400 m", distance: "12 km + drive", meals: "B/L/D", accommodation: "Hotel" },
    { day: 13, title: "Free day in Kathmandu", description: "Rest and sightseeing.", altitude: "1,400 m", meals: "Breakfast", accommodation: "Hotel" },
    { day: 14, title: "Departure", description: "Transfer to airport.", altitude: "1,400 m", meals: "Breakfast", accommodation: "—" },
  ],
  includes: INC, excludes: EXC, departures: deps("$1,290 pp"),
  usefulInfo: [
    { title: "Best Season", content: "Spring and autumn. The valley is not suitable in monsoon or deep winter." },
    { title: "Tsho Rolpa", content: "One of Nepal's largest and most dramatic moraine-dammed glacial lakes. It has been monitored for flood risk — this is entirely safe for trekkers to visit." },
    { title: "Crowds", content: "Virtually none — the Rolwaling valley sees only a few hundred trekkers annually. Expect genuinely pristine wilderness." },
    { title: "Accommodation", content: "Simple but clean local lodges in Beding and Na. The Simigaon and Dongang sections have basic tea houses." },
    { title: "No Domestic Flight", content: "Rolwaling is reached by road from Kathmandu — no weather-dependent mountain flights required." },
  ],
  faqs: [
    { q: "Why is Rolwaling so rarely visited?", a: "Limited promotion, no road access beyond Dolakha, and the absence of famous landmarks keeps numbers low — which is exactly what makes it special." },
    { q: "Is the valley safe?", a: "Yes — the Gaurishankar Conservation Area is well managed and trails are established, albeit quiet." },
    { q: "Can I add Pachermo?", a: "Yes — adding Pachermo climbing extends the trip to 20 days. The peak base camp is a natural extension from Na." },
    { q: "What is Tsho Rolpa like?", a: "A vast turquoise lake dammed by glacial moraine — extraordinary in scale and utterly remote. The surrounding peaks and glaciers are visible from the shore." },
    { q: "Is the road to Dolakha reliable?", a: "Yes — a sealed and unsealed highway to Dolakha/Charikot, 5–6 hours from Kathmandu." },
  ],
  altitudeProfile: [
    { day: 1, label: "Kathmandu", altitude: 1400 }, { day: 2, label: "Dolakha", altitude: 1850 }, { day: 3, label: "Simigaon", altitude: 2000 }, { day: 5, label: "Beding", altitude: 3700 }, { day: 7, label: "Na", altitude: 4180 }, { day: 8, label: "Tsho Rolpa", altitude: 4580 }, { day: 9, label: "Beding", altitude: 3700 }, { day: 12, label: "Kathmandu", altitude: 1400 },
  ],
  mapEmbedUrl: "https://maps.google.com/maps?q=Rolwaling+Valley+Nepal&z=11&output=embed",
  price: "$1,290", breadcrumb: [...BC],
  relatedPackages: [
    { title: "Tashi Lapcha Pass Trek", href: BASE + "tashi-lapcha-pass-trek", duration: "16 Days", price: "$1,590", image: IMG("photo-1544735716-392fe2489ffa", 400) },
    { title: "Rolwaling–Khumbu Traverse", href: BASE + "rolwaling-khumbu-traverse", duration: "18 Days", price: "$1,890", image: IMG("photo-1506905925346-21bda4d32df4", 400) },
    { title: "Na & Tsho Rolpa", href: BASE + "na-tsho-rolpa", duration: "10 Days", price: "$990", image: IMG("photo-1575728252059-db39e3f98f27", 400) },
  ],
};

export const tashiLapchaTrek: TrekPackage = {
  slug: "tashi-lapcha-pass-trek",
  heroImage: IMG("photo-1544735716-392fe2489ffa", 1600), heroAlt: "Tashi Lapcha pass trek linking Rolwaling to Khumbu",
  badge: "Technical Pass", title: "Tashi Lapcha Pass Trek", tagline: "A legendary technical pass crossing at 5,755m — linking the wild Rolwaling valley to the Khumbu, historically used by Sherpa traders for generations.",
  overview: "The Tashi Lapcha (5,755m) is a legendary high pass linking the Rolwaling valley to the Khumbu, historically used by Sherpa traders and porters for centuries. The technical fixed-rope headwall on the Rolwaling side is the defining challenge — a steep 200m section above 5,000m requiring confident rope and crampon skills. This 16-day route begins in Dolakha, traverses the full Rolwaling valley via Beding and Na, crosses the pass on fixed ropes and descends through Thame into the Khumbu, finishing in Namche and Lukla. A complete two-valley traverse with no retracing.",
  stats: [
    { icon: "clock", label: "Duration", value: "16 Days" },
    { icon: "mountain", label: "Max Altitude", value: "5,755 m" },
    { icon: "users", label: "Group Size", value: "2–10" },
    { icon: "difficulty", label: "Difficulty", value: "Challenging" },
    { icon: "start", label: "Starts From", value: "Kathmandu" },
  ],
  highlights: ["Cross the legendary Tashi Lapcha pass (5,755m) on fixed ropes", "Complete traverse from Rolwaling to the Khumbu — no retracing", "Thame village — a traditional Khumbu Sherpa community rarely visited", "Wild Rolwaling valley approach with Gauri Shankar views", "Tsho Rolpa glacial lake on the approach"],
  itinerary: [
    { day: 1, title: "Arrival in Kathmandu (1,400m)", description: "Airport pick-up, hotel and welcome dinner.", altitude: "1,400 m", meals: "Dinner", accommodation: "Hotel" },
    { day: 2, title: "Drive to Dolakha (1,850m)", description: "5–6 hour drive to the trailhead.", altitude: "1,850 m", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 3, title: "Trek to Beding (3,700m)", description: "Trek through the Rolwaling valley in two stages.", altitude: "3,700 m", distance: "36 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 5, title: "Acclimatisation in Beding — Tsho Rolpa", description: "Acclimatisation hike to Tsho Rolpa lake.", altitude: "4,580 m", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 6, title: "Trek to Na (4,180m)", description: "Move to the high summer settlement.", altitude: "4,180 m", distance: "7 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 7, title: "Trek to Tashi Lapcha Base (4,800m)", description: "Camp below the fixed-rope headwall.", altitude: "4,800 m", distance: "8 km", meals: "B/L/D", accommodation: "Tented Camp" },
    { day: 8, title: "Cross Tashi Lapcha (5,755m) to Drolambu (5,000m)", description: "Pre-dawn start up the fixed-rope headwall and over the pass. Descend to the Khumbu glacier camp.", altitude: "5,755 m", distance: "10 km", meals: "B/L/D", accommodation: "Tented Camp" },
    { day: 9, title: "Trek to Thame (3,800m)", description: "Descend the glacier to the traditional Sherpa village of Thame.", altitude: "3,800 m", distance: "12 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 10, title: "Trek to Namche Bazaar (3,440m)", description: "Reach the Sherpa capital.", altitude: "3,440 m", distance: "9 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 11, title: "Trek to Lukla (2,840m)", description: "Descend to Lukla.", altitude: "2,840 m", distance: "19 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 12, title: "Fly to Kathmandu", description: "Morning flight to Kathmandu.", altitude: "1,400 m", meals: "Breakfast", accommodation: "Hotel" },
    { day: 13, title: "Free day in Kathmandu", description: "Sightseeing or shopping.", altitude: "1,400 m", meals: "Breakfast", accommodation: "Hotel" },
    { day: 16, title: "Final departure", description: "Days 14–15 buffer. Transfer to airport.", altitude: "1,400 m", meals: "Breakfast", accommodation: "—" },
  ],
  includes: [...INC, "Sagarmatha National Park entry and Khumbu municipality fee for Khumbu section"], excludes: EXC, departures: deps("$1,590 pp"),
  usefulInfo: [
    { title: "Best Season", content: "Spring and autumn. The headwall can be very icy; conditions confirmed before departure." },
    { title: "Technical Skills", content: "Fixed-rope ascension, crampon use and basic glacier walking are required. Prior experience above 5,000m is strongly recommended." },
    { title: "The Headwall", content: "The 200m fixed-rope section on the Rolwaling side of the pass — steep snow and ice at 5,000–5,755m — is the crux of the route." },
    { title: "Permits", content: "Gaurishankar Conservation Area, Sagarmatha National Park, Khumbu municipality and TIMS all included." },
    { title: "Traversal", content: "Start in Dolakha, end in Lukla — a complete cross-valley traverse with no retracing." },
  ],
  faqs: [
    { q: "Is this a climbing peak expedition?", a: "No NMA climbing permit is required — it is a trekking pass crossing. However, crampon and rope skills are essential." },
    { q: "Can I add Pachermo?", a: "Yes — Pachermo's base camp is very close to the Tashi Lapcha route. We can add a summit attempt with 3–4 extra days." },
    { q: "What if the pass is impassable?", a: "We retrace via the Rolwaling valley. Safety is non-negotiable." },
    { q: "Is Thame worth visiting?", a: "Yes — Thame is a beautiful, traditional Khumbu Sherpa village rarely visited by EBC trekkers. Ama Dablam is visible from the village." },
    { q: "How does it compare to the Three Passes circuit?", a: "The Tashi Lapcha is a single pass but arguably more dramatic and far less crowded than the Khumbu passes. The Rolwaling approach is completely different from anything on the EBC trail." },
  ],
  altitudeProfile: [
    { day: 1, label: "Kathmandu", altitude: 1400 }, { day: 2, label: "Dolakha", altitude: 1850 }, { day: 3, label: "Beding", altitude: 3700 }, { day: 5, label: "Tsho Rolpa", altitude: 4580 }, { day: 7, label: "Lapcha Base", altitude: 4800 }, { day: 8, label: "Tashi Lapcha", altitude: 5755 }, { day: 8, label: "Drolambu", altitude: 5000 }, { day: 9, label: "Thame", altitude: 3800 }, { day: 10, label: "Namche", altitude: 3440 }, { day: 11, label: "Lukla", altitude: 2840 }, { day: 12, label: "Kathmandu", altitude: 1400 },
  ],
  mapEmbedUrl: "https://maps.google.com/maps?q=Tashi+Lapcha+Pass+Nepal&z=10&output=embed",
  price: "$1,590", breadcrumb: [...BC],
  relatedPackages: [
    { title: "Rolwaling Valley Trek", href: BASE + "rolwaling-valley-trek", duration: "14 Days", price: "$1,290", image: IMG("photo-1464822759023-fed622ff2c3b", 400) },
    { title: "Rolwaling–Khumbu Traverse", href: BASE + "rolwaling-khumbu-traverse", duration: "18 Days", price: "$1,890", image: IMG("photo-1506905925346-21bda4d32df4", 400) },
    { title: "Na & Tsho Rolpa", href: BASE + "na-tsho-rolpa", duration: "10 Days", price: "$990", image: IMG("photo-1575728252059-db39e3f98f27", 400) },
  ],
};

export const rolwalingKhumbu: TrekPackage = {
  slug: "rolwaling-khumbu-traverse",
  heroImage: IMG("photo-1506905925346-21bda4d32df4", 1600), heroAlt: "Rolwaling to Khumbu traverse Nepal",
  badge: "Grand Traverse", title: "Rolwaling–Khumbu Traverse", tagline: "An 18-day expedition-style traverse from the wild Rolwaling valley to Everest Base Camp via the Tashi Lapcha — one of Nepal's greatest mountain crossings.",
  overview: "The Rolwaling–Khumbu Traverse is one of the finest multi-valley journeys in the entire Himalaya — beginning in Dolakha, traversing the pristine Rolwaling valley via Beding and Na, crossing the technical Tashi Lapcha pass (5,755m) into the Khumbu, and continuing all the way to Everest Base Camp (5,364m) and Kala Patthar (5,545m) before exiting via Lukla. This 18-day expedition-style trek delivers wild, uncrowded wilderness on the Rolwaling side and the drama of the world's most famous trekking route on the Khumbu side — a compelling combination for experienced mountain travellers.",
  stats: [
    { icon: "clock", label: "Duration", value: "18 Days" },
    { icon: "mountain", label: "Max Altitude", value: "5,545 m" },
    { icon: "users", label: "Group Size", value: "2–10" },
    { icon: "difficulty", label: "Difficulty", value: "Strenuous" },
    { icon: "start", label: "Starts From", value: "Kathmandu" },
  ],
  highlights: ["Complete Rolwaling–Khumbu traverse via the Tashi Lapcha (5,755m)", "Everest Base Camp (5,364m) and Kala Patthar (5,545m)", "Wild Rolwaling valley and Tsho Rolpa glacial lake", "Thame — a traditional Khumbu Sherpa village", "One of the finest and most varied mountain traverses in Nepal"],
  itinerary: [
    { day: 1, title: "Arrival in Kathmandu (1,400m)", description: "Airport pick-up, hotel and welcome dinner.", altitude: "1,400 m", meals: "Dinner", accommodation: "Hotel" },
    { day: 2, title: "Drive to Dolakha (1,850m)", description: "5–6 hour drive to the Rolwaling trailhead.", altitude: "1,850 m", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 3, title: "Trek to Beding (3,700m)", description: "Trek through the Rolwaling valley in two stages.", altitude: "3,700 m", distance: "36 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 5, title: "Tsho Rolpa (4,580m) acclimatisation", description: "Acclimatisation hike to Tsho Rolpa glacial lake.", altitude: "4,580 m", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 6, title: "Trek to Tashi Lapcha Base (4,800m)", description: "Camp below the headwall.", altitude: "4,800 m", distance: "10 km", meals: "B/L/D", accommodation: "Tented Camp" },
    { day: 7, title: "Cross Tashi Lapcha (5,755m) to Drolambu (5,000m)", description: "Cross the fixed-rope headwall and descend.", altitude: "5,755 m", distance: "10 km", meals: "B/L/D", accommodation: "Tented Camp" },
    { day: 8, title: "Trek to Thame (3,800m)", description: "Descend the glacier to Thame.", altitude: "3,800 m", distance: "12 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 9, title: "Trek to Namche Bazaar (3,440m)", description: "Reach the Sherpa capital.", altitude: "3,440 m", distance: "9 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 10, title: "Acclimatisation in Namche", description: "Rest and acclimatisation hike.", altitude: "3,440 m", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 11, title: "Trek to Dingboche (4,410m)", description: "Trek up the valley via Tengboche.", altitude: "4,410 m", distance: "16 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 12, title: "Trek to Lobuche (4,940m)", description: "Climb to Lobuche.", altitude: "4,940 m", distance: "9 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 13, title: "Trek to Everest Base Camp (5,364m) — Gorak Shep", description: "Visit Everest Base Camp at the foot of the Khumbu Icefall.", altitude: "5,364 m", distance: "9 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 14, title: "Kala Patthar (5,545m) — descend to Pheriche (4,240m)", description: "Pre-dawn Kala Patthar sunrise then long descent.", altitude: "5,545 m", distance: "14 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 15, title: "Trek to Namche (3,440m)", description: "Descend to Namche.", altitude: "3,440 m", distance: "19 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 16, title: "Trek to Lukla (2,840m)", description: "Final trekking day.", altitude: "2,840 m", distance: "16 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 17, title: "Fly to Kathmandu", description: "Morning flight to Kathmandu.", altitude: "1,400 m", meals: "Breakfast", accommodation: "Hotel" },
    { day: 18, title: "Departure", description: "Transfer to airport.", altitude: "1,400 m", meals: "Breakfast", accommodation: "—" },
  ],
  includes: [...INC, "Sagarmatha National Park entry and Khumbu municipality fee"], excludes: EXC, departures: deps("$1,890 pp"),
  usefulInfo: [
    { title: "Best Season", content: "Spring and autumn." },
    { title: "Technical Skills", content: "Fixed-rope ascension and crampon use required for the Tashi Lapcha crossing." },
    { title: "Two Valleys", content: "The Rolwaling (wild, remote, few trekkers) and the Khumbu (famous, dramatic, well-facilitated) complement each other perfectly in a single traverse." },
    { title: "Acclimatisation", content: "Tsho Rolpa (4,580m) + Namche rest day provide good acclimatisation before EBC and Kala Patthar." },
    { title: "Permits", content: "Gaurishankar Conservation Area, Sagarmatha National Park, Khumbu municipality and TIMS all included." },
  ],
  faqs: [
    { q: "Is this better than the Three Passes circuit?", a: "Different but equally rewarding — the Rolwaling approach is completely different from anything on the EBC trail and the Tashi Lapcha is more adventurous than the Khumbu passes." },
    { q: "Can I add Pachermo?", a: "Yes — adding Pachermo base camp and summit from the Rolwaling side extends the trip to 22 days. Contact us to arrange." },
    { q: "How tired will I be by EBC?", a: "Very fit — by the time you reach EBC on Day 13 you will have already trekked for 12 days at altitude. The final Khumbu stages are demanding but you will be very well acclimatised." },
    { q: "Is this suitable for first-time Nepal trekkers?", a: "No — the Tashi Lapcha crossing and the cumulative altitude demand prior multi-day trekking experience, ideally including prior high-altitude trekking above 5,000m." },
    { q: "Can I fly out from somewhere other than Lukla?", a: "Helicopter from EBC or Pheriche is an alternative. We can arrange this if time is tight." },
  ],
  altitudeProfile: [
    { day: 1, label: "Kathmandu", altitude: 1400 }, { day: 3, label: "Beding", altitude: 3700 }, { day: 5, label: "Tsho Rolpa", altitude: 4580 }, { day: 7, label: "Tashi Lapcha", altitude: 5755 }, { day: 8, label: "Thame", altitude: 3800 }, { day: 9, label: "Namche", altitude: 3440 }, { day: 12, label: "Lobuche", altitude: 4940 }, { day: 13, label: "EBC", altitude: 5364 }, { day: 14, label: "Kala Patthar", altitude: 5545 }, { day: 16, label: "Lukla", altitude: 2840 }, { day: 17, label: "Kathmandu", altitude: 1400 },
  ],
  mapEmbedUrl: "https://maps.google.com/maps?q=Rolwaling+Valley+Nepal&z=10&output=embed",
  price: "$1,890", breadcrumb: [...BC],
  relatedPackages: [
    { title: "Rolwaling Valley Trek", href: BASE + "rolwaling-valley-trek", duration: "14 Days", price: "$1,290", image: IMG("photo-1464822759023-fed622ff2c3b", 400) },
    { title: "Tashi Lapcha Pass Trek", href: BASE + "tashi-lapcha-pass-trek", duration: "16 Days", price: "$1,590", image: IMG("photo-1544735716-392fe2489ffa", 400) },
    { title: "Na & Tsho Rolpa", href: BASE + "na-tsho-rolpa", duration: "10 Days", price: "$990", image: IMG("photo-1575728252059-db39e3f98f27", 400) },
  ],
};

export const naTshoRolpa: TrekPackage = {
  slug: "na-tsho-rolpa",
  heroImage: IMG("photo-1575728252059-db39e3f98f27", 1600), heroAlt: "Tsho Rolpa glacial lake, Rolwaling valley Nepal",
  badge: "Accessible", title: "Na & Tsho Rolpa Trek", tagline: "10 days to one of Nepal's most dramatic glacial lakes — Tsho Rolpa (4,580m) in the wild Rolwaling valley, with no crowds and extraordinary scenery.",
  overview: "This shorter 10-day itinerary explores the lower and middle Rolwaling valley as far as Tsho Rolpa glacial lake at 4,580m, one of Nepal's largest and most dramatic moraine-dammed lakes. The route is accessible to fit trekkers without technical climbing requirements and delivers an extraordinary sense of wilderness — Gauri Shankar and the Rolwaling peaks tower above the valley, and the turquoise lake at the head of the valley is one of the finest natural sights in Nepal. Virtually no other trekkers.",
  stats: [
    { icon: "clock", label: "Duration", value: "10 Days" },
    { icon: "mountain", label: "Max Altitude", value: "4,580 m" },
    { icon: "users", label: "Group Size", value: "2–14" },
    { icon: "difficulty", label: "Difficulty", value: "Moderate" },
    { icon: "start", label: "Starts From", value: "Kathmandu" },
  ],
  highlights: ["Tsho Rolpa glacial lake (4,580m) — one of Nepal's largest and most dramatic", "Gauri Shankar (7,134m) and Rolwaling peaks throughout the route", "Virtually no other trekkers — genuine wilderness solitude", "No technical climbing required", "Na summer settlement — traditional yak-herding culture"],
  itinerary: [
    { day: 1, title: "Arrival in Kathmandu (1,400m)", description: "Airport pick-up, hotel and welcome dinner.", altitude: "1,400 m", meals: "Dinner", accommodation: "Hotel" },
    { day: 2, title: "Drive to Dolakha (1,850m)", description: "5–6 hour drive to the trailhead.", altitude: "1,850 m", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 3, title: "Trek to Simigaon (2,000m)", description: "Begin the Rolwaling trail.", altitude: "2,000 m", distance: "12 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 4, title: "Trek to Beding (3,700m)", description: "Trek the upper valley through dramatic scenery.", altitude: "3,700 m", distance: "24 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 5, title: "Trek to Na (4,180m)", description: "Move to the summer grazing settlement.", altitude: "4,180 m", distance: "7 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 6, title: "Hike to Tsho Rolpa (4,580m) — return to Na", description: "Full-day hike to the glacial lake and back.", altitude: "4,580 m", distance: "9 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 7, title: "Trek to Beding (3,700m)", description: "Return to Beding.", altitude: "3,700 m", distance: "7 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 8, title: "Trek to Simigaon — drive to Dolakha", description: "Complete descent and drive.", altitude: "1,850 m", distance: "24 km + drive", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 9, title: "Drive to Kathmandu", description: "Return to Kathmandu.", altitude: "1,400 m", meals: "Breakfast", accommodation: "Hotel" },
    { day: 10, title: "Departure", description: "Transfer to airport.", altitude: "1,400 m", meals: "Breakfast", accommodation: "—" },
  ],
  includes: INC, excludes: EXC, departures: deps("$990 pp"),
  usefulInfo: [
    { title: "Best Season", content: "Spring and autumn. Snow closes the trail in winter." },
    { title: "No Technical Skills", content: "No ropes or crampons needed — this is a pure trekking route to 4,580m." },
    { title: "Tsho Rolpa Safety", content: "The lake has been monitored for glacial lake outburst flood risk. Visiting the shoreline is completely safe for trekkers." },
    { title: "Crowds", content: "Very few trekkers visit Na or Tsho Rolpa annually. You will likely have the lake entirely to yourself." },
    { title: "Upgrading", content: "If you enjoy the valley you can upgrade to the full Rolwaling Valley Trek (14 days) or add Pachermo climbing." },
  ],
  faqs: [
    { q: "Is this good for first-time Nepal trekkers?", a: "Yes — the trail is clear and well-graded, and the maximum altitude (4,580m) is manageable for fit trekkers with two nights at Beding for acclimatisation." },
    { q: "What is the lake like?", a: "An enormous turquoise glacial lake dammed by moraine, surrounded by glaciers and high peaks — extraordinary in scale and utterly isolated." },
    { q: "Can I add climbing?", a: "Yes — Ramdung Go or Yala are accessible add-ons. Pachermo adds more days. We can build a combined itinerary." },
    { q: "Is it possible to camp at the lake?", a: "We can arrange a tented camp at Tsho Rolpa if preferred — a magical night beside the lake." },
    { q: "How far is Tsho Rolpa from Na?", a: "About 4.5 km (90 min–2 hours) on a clear trail along the valley floor." },
  ],
  altitudeProfile: [
    { day: 1, label: "Kathmandu", altitude: 1400 }, { day: 2, label: "Dolakha", altitude: 1850 }, { day: 4, label: "Beding", altitude: 3700 }, { day: 5, label: "Na", altitude: 4180 }, { day: 6, label: "Tsho Rolpa", altitude: 4580 }, { day: 7, label: "Beding", altitude: 3700 }, { day: 9, label: "Kathmandu", altitude: 1400 },
  ],
  mapEmbedUrl: "https://maps.google.com/maps?q=Tsho+Rolpa+Rolwaling+Nepal&z=11&output=embed",
  price: "$990", breadcrumb: [...BC],
  relatedPackages: [
    { title: "Rolwaling Valley Trek", href: BASE + "rolwaling-valley-trek", duration: "14 Days", price: "$1,290", image: IMG("photo-1464822759023-fed622ff2c3b", 400) },
    { title: "Tashi Lapcha Pass Trek", href: BASE + "tashi-lapcha-pass-trek", duration: "16 Days", price: "$1,590", image: IMG("photo-1544735716-392fe2489ffa", 400) },
    { title: "Rolwaling–Khumbu Traverse", href: BASE + "rolwaling-khumbu-traverse", duration: "18 Days", price: "$1,890", image: IMG("photo-1506905925346-21bda4d32df4", 400) },
  ],
};

export const ROLWALING_TREKS: TrekPackage[] = [rolwalingValley, tashiLapchaTrek, rolwalingKhumbu, naTshoRolpa];
export function getRolwalingTrek(slug: string) { return ROLWALING_TREKS.find(t => t.slug === slug); }
