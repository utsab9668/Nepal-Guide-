import type { ClimbingDetailProps, Departure } from "@/components/shared/ClimbingDetailPage";
export interface TrekPackage extends ClimbingDetailProps { slug: string; }

const BC = [{ label: "Home", href: "/" }, { label: "Trekking", href: "/trekking" }, { label: "Manaslu Region", href: "/trekking/manaslu-region" }];
const BASE = "/trekking/manaslu-region/";
const IMG = (id: string, w = 1200) => `https://images.unsplash.com/${id}?w=${w}&q=80&auto=format&fit=crop`;

const INC = ["Airport transfers", "2 nights 3-star hotel in Kathmandu with breakfast", "All meals throughout", "Tea-house lodges", "Licensed trekking guide", "Porter service", "Manaslu restricted area permit, MCAP and ACAP entry fees, TIMS card", "All surface transport", "First-aid kit", "Trekking map", "All taxes"];
const EXC = ["International airfare", "Nepal visa", "Rescue insurance", "Personal expenses and tips", "Anything not in cost-includes"];
function deps(price: string): Departure[] {
  return ([["March",22,"Available"],["April",10,"Limited"],["April",28,"Available"],["May",12,"Available"],["September",22,"Available"],["October",10,"Available"],["October",28,"Limited"],["November",12,"Available"]] as [string,number,Departure["status"]][]).map(([m,d,s]) => ({ date: `${m} ${d}, 2025`, status: s, price }));
}

export const manasluCircuit: TrekPackage = {
  slug: "manaslu-circuit-trek",
  heroImage: IMG("photo-1529444433747-6e63fd64b7c5", 1600), heroAlt: "Manaslu Circuit trek Nepal",
  badge: "Best in Class", title: "Manaslu Circuit Trek", tagline: "One of Nepal's greatest wilderness treks — 14 days circumnavigating the world's eighth highest mountain across the Larkya La (5,160m).",
  overview: "The Manaslu Circuit circumnavigates Manaslu (8,163m) through the Budhi Gandaki valley and over the Larkya La pass (5,160m) — one of the finest trekking experiences in Nepal and far less crowded than the Everest and Annapurna circuits. The route passes through Tibetan-influenced villages, ancient monasteries, high summer grazing grounds and pristine wilderness. A restricted area permit limits daily visitor numbers, keeping the trail genuinely remote. The Larkya La crossing and the views of Manaslu's east face from the valley below are unmissable Himalayan experiences.",
  stats: [
    { icon: "clock", label: "Duration", value: "14 Days" },
    { icon: "mountain", label: "Max Altitude", value: "5,160 m" },
    { icon: "users", label: "Group Size", value: "2–14" },
    { icon: "difficulty", label: "Difficulty", value: "Challenging" },
    { icon: "start", label: "Starts From", value: "Kathmandu" },
  ],
  highlights: ["Larkya La pass (5,160m) — the classic Manaslu Circuit high crossing", "Tibetan-influenced villages of Namrung, Lho and Samagaon", "Manaslu (8,163m) east face views from the valley floor", "Restricted area permit — far fewer trekkers than Everest or Annapurna", "Diverse landscape: subtropical gorge to high alpine plateau"],
  itinerary: [
    { day: 1, title: "Arrival in Kathmandu (1,400m)", description: "Airport pick-up, hotel and welcome dinner.", altitude: "1,400 m", meals: "Dinner", accommodation: "Hotel" },
    { day: 2, title: "Drive to Soti Khola (700m)", description: "7-hour drive to the Budhi Gandaki trailhead.", altitude: "700 m", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 3, title: "Trek to Machha Khola (900m)", description: "Trek along the Budhi Gandaki through subtropical forest.", altitude: "900 m", distance: "12 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 4, title: "Trek to Jagat (1,340m)", description: "Enter the restricted area and cross suspension bridges.", altitude: "1,340 m", distance: "14 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 5, title: "Trek to Deng (1,804m)", description: "Trek through narrowing gorge with waterfalls.", altitude: "1,804 m", distance: "12 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 6, title: "Trek to Namrung (2,630m)", description: "Villages become more Tibetan in character.", altitude: "2,630 m", distance: "13 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 7, title: "Trek to Samagaon (3,530m)", description: "Arrive in the last major village with Manaslu views.", altitude: "3,530 m", distance: "14 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 8, title: "Acclimatisation in Samagaon", description: "Rest day with hike to Manaslu Base Camp viewpoint (4,400m).", altitude: "3,530 m", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 9, title: "Trek to Samdo (3,860m)", description: "Move toward the Larkya La.", altitude: "3,860 m", distance: "8 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 10, title: "Trek to Larkya Phedi / Dharmasala (4,460m)", description: "Final camp before the high pass.", altitude: "4,460 m", distance: "7 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 11, title: "Cross Larkya La (5,160m) to Bimthang (3,590m)", description: "Cross the famous pass and descend into the Marsyangdi valley.", altitude: "5,160 m", distance: "14 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 12, title: "Trek to Dharapani (1,860m)", description: "Long descent to the main valley floor.", altitude: "1,860 m", distance: "16 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 13, title: "Drive to Kathmandu", description: "Drive back to Kathmandu.", altitude: "1,400 m", meals: "Breakfast", accommodation: "Hotel" },
    { day: 14, title: "Departure", description: "Transfer to airport for onward flight.", altitude: "1,400 m", meals: "Breakfast", accommodation: "—" },
  ],
  includes: INC, excludes: EXC, departures: deps("$1,590 pp"),
  usefulInfo: [
    { title: "Best Season", content: "Spring and autumn only. The Larkya La is dangerous in winter and monsoon." },
    { title: "Restricted Area", content: "The Manaslu Circuit requires a special restricted area permit limiting daily visitors — this keeps the trail genuinely wild." },
    { title: "Larkya La Day", content: "The pass crossing is a long, cold day (6–10 hours). Start by 4am from Dharmasala. We always check weather before departure." },
    { title: "Acclimatisation", content: "A rest day at Samagaon (3,530m) is essential before the pass. Blood oxygen monitored from 3,000m." },
    { title: "Permits", content: "Restricted area permit, MCAP entry and ACAP entry (Marsyangdi side) are all included." },
  ],
  faqs: [
    { q: "Why is the Manaslu Circuit better than Everest or Annapurna?", a: "Far fewer trekkers, a restricted area that preserves genuine wilderness, Tibetan cultural immersion, and comparable or superior mountain scenery. It is Nepal's best-kept trekking secret." },
    { q: "How hard is the Larkya La?", a: "It is a high pass (5,160m) requiring good fitness and acclimatisation. No technical climbing — just a long, demanding day walk at altitude." },
    { q: "Can I add Manaslu Base Camp?", a: "Yes — a side trip to Manaslu BC from Samagaon adds a half day and is worth it for views of the south face." },
    { q: "Are permits difficult to arrange?", a: "We arrange all permits in advance — restricted area, MCAP and ACAP. Numbers are limited per day so early booking is important." },
    { q: "What is the accommodation like?", a: "Good tea houses throughout — better than many expect, with private rooms, good food and charging in most villages." },
  ],
  altitudeProfile: [
    { day: 1, label: "Kathmandu", altitude: 1400 }, { day: 2, label: "Soti Khola", altitude: 700 }, { day: 6, label: "Namrung", altitude: 2630 }, { day: 7, label: "Samagaon", altitude: 3530 }, { day: 9, label: "Samdo", altitude: 3860 }, { day: 10, label: "Larkya Phedi", altitude: 4460 }, { day: 11, label: "Larkya La", altitude: 5160 }, { day: 11, label: "Bimthang", altitude: 3590 }, { day: 12, label: "Dharapani", altitude: 1860 }, { day: 13, label: "Kathmandu", altitude: 1400 },
  ],
  mapEmbedUrl: "https://maps.google.com/maps?q=Manaslu+Circuit+Nepal&z=10&output=embed",
  price: "$1,590", breadcrumb: [...BC],
  relatedPackages: [
    { title: "Manaslu Base Camp Trek", href: BASE + "manaslu-base-camp-trek", duration: "18 Days", price: "$1,990", image: IMG("photo-1544735716-392fe2489ffa", 400) },
    { title: "Tsum Valley Trek", href: BASE + "tsum-valley-trek", duration: "16 Days", price: "$1,790", image: IMG("photo-1464822759023-fed622ff2c3b", 400) },
    { title: "Manaslu–Annapurna Circuit", href: BASE + "manaslu-annapurna-circuit", duration: "22 Days", price: "$2,290", image: IMG("photo-1506905925346-21bda4d32df4", 400) },
  ],
};

export const manasluBasecamp: TrekPackage = {
  slug: "manaslu-base-camp-trek",
  heroImage: IMG("photo-1544735716-392fe2489ffa", 1600), heroAlt: "Manaslu Base Camp trek Nepal",
  badge: "Extended Route", title: "Manaslu Base Camp Trek", tagline: "The full Manaslu Circuit extended to the base camp of the eighth highest mountain — 18 days of wilderness, culture and 8,163m drama.",
  overview: "This extended 18-day itinerary adds a detour to Manaslu Base Camp (4,800m) from the classic circuit at Samagaon, allowing trekkers to view the full scale of Manaslu's south face at close range — an extraordinary sight. The route otherwise follows the complete Manaslu Circuit with the Larkya La crossing, making it the most comprehensive trek available in the Manaslu region.",
  stats: [
    { icon: "clock", label: "Duration", value: "18 Days" },
    { icon: "mountain", label: "Max Altitude", value: "5,160 m" },
    { icon: "users", label: "Group Size", value: "2–12" },
    { icon: "difficulty", label: "Difficulty", value: "Strenuous" },
    { icon: "start", label: "Starts From", value: "Kathmandu" },
  ],
  highlights: ["Manaslu Base Camp (4,800m) — view Manaslu's towering south face up close", "Complete Manaslu Circuit with Larkya La (5,160m) crossing", "Samagaon and Samdo — traditional Tibetan-influenced villages", "Some of Nepal's most remote and spectacular wilderness trekking", "Restricted area permit — far fewer trekkers than other circuits"],
  itinerary: [
    { day: 1, title: "Arrival in Kathmandu (1,400m)", description: "Airport pick-up, hotel and welcome dinner.", altitude: "1,400 m", meals: "Dinner", accommodation: "Hotel" },
    { day: 2, title: "Drive to Soti Khola (700m)", description: "7-hour drive to the trailhead.", altitude: "700 m", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 3, title: "Trek to Machha Khola (900m)", description: "Begin along the Budhi Gandaki.", altitude: "900 m", distance: "12 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 4, title: "Trek to Jagat (1,340m)", description: "Enter restricted area.", altitude: "1,340 m", distance: "14 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 5, title: "Trek to Deng (1,804m)", description: "Trek through the narrowing gorge.", altitude: "1,804 m", distance: "12 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 6, title: "Trek to Namrung (2,630m)", description: "Villages become more Tibetan.", altitude: "2,630 m", distance: "13 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 7, title: "Trek to Samagaon (3,530m)", description: "Arrive beneath Manaslu.", altitude: "3,530 m", distance: "14 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 8, title: "Acclimatisation in Samagaon", description: "Rest day.", altitude: "3,530 m", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 9, title: "Trek to Manaslu Base Camp (4,800m) — return to Samagaon", description: "Full-day side trip to Manaslu BC for south face views.", altitude: "4,800 m", distance: "18 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 10, title: "Trek to Samdo (3,860m)", description: "Move toward the Larkya La.", altitude: "3,860 m", distance: "8 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 11, title: "Acclimatisation in Samdo", description: "Second rest day for altitude adaptation.", altitude: "3,860 m", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 12, title: "Trek to Larkya Phedi (4,460m)", description: "Final camp before the high pass.", altitude: "4,460 m", distance: "7 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 13, title: "Cross Larkya La (5,160m) to Bimthang (3,590m)", description: "Cross the famous pass.", altitude: "5,160 m", distance: "14 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 14, title: "Trek to Dharapani (1,860m)", description: "Long descent to the valley.", altitude: "1,860 m", distance: "16 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 15, title: "Drive to Kathmandu", description: "Drive back.", altitude: "1,400 m", meals: "Breakfast", accommodation: "Hotel" },
    { day: 16, title: "Free day in Kathmandu", description: "Sightseeing or shopping.", altitude: "1,400 m", meals: "Breakfast", accommodation: "Hotel" },
    { day: 18, title: "Departure", description: "Days 17 buffer. Transfer to airport.", altitude: "1,400 m", meals: "Breakfast", accommodation: "—" },
  ],
  includes: INC, excludes: EXC, departures: deps("$1,990 pp"),
  usefulInfo: [
    { title: "Best Season", content: "Spring and autumn." },
    { title: "Manaslu Base Camp", content: "The base camp visit from Samagaon is a long day hike (9 km each way) at altitude. Good fitness is required." },
    { title: "Two Rest Days", content: "An additional rest day at Samdo is added versus the standard circuit to allow extra acclimatisation before the Larkya La." },
    { title: "Permits", content: "All permits as per the Manaslu Circuit are included." },
    { title: "Difficulty", content: "More demanding than the standard circuit due to the base camp day's extra altitude and distance." },
  ],
  faqs: [
    { q: "Is the base camp visit during expedition season special?", a: "Yes — in spring (April–May) you may see expedition teams at base camp preparing for Manaslu summit attempts." },
    { q: "How steep is the base camp approach?", a: "It is a gradual glacial moraine walk at high altitude — no technical sections but very demanding at 4,800m." },
    { q: "Is this better than the standard circuit?", a: "For trekkers with time it is significantly more rewarding — the base camp views of Manaslu's south face are spectacular and rarely seen by trekkers." },
    { q: "Can I add the Tsum Valley?", a: "Yes — combining Tsum Valley adds 6–8 days. See our combined Tsum Valley + Manaslu Circuit packages." },
    { q: "What is the weather like at base camp?", a: "Cold and variable at 4,800m — bring warm layers, sun protection and expect afternoon cloud build-up." },
  ],
  altitudeProfile: [
    { day: 1, label: "Kathmandu", altitude: 1400 }, { day: 7, label: "Samagaon", altitude: 3530 }, { day: 9, label: "Manaslu BC", altitude: 4800 }, { day: 10, label: "Samdo", altitude: 3860 }, { day: 12, label: "Larkya Phedi", altitude: 4460 }, { day: 13, label: "Larkya La", altitude: 5160 }, { day: 13, label: "Bimthang", altitude: 3590 }, { day: 14, label: "Dharapani", altitude: 1860 }, { day: 15, label: "Kathmandu", altitude: 1400 },
  ],
  mapEmbedUrl: "https://maps.google.com/maps?q=Manaslu+Base+Camp+Nepal&z=10&output=embed",
  price: "$1,990", breadcrumb: [...BC],
  relatedPackages: [
    { title: "Manaslu Circuit Trek", href: BASE + "manaslu-circuit-trek", duration: "14 Days", price: "$1,590", image: IMG("photo-1529444433747-6e63fd64b7c5", 400) },
    { title: "Tsum Valley Trek", href: BASE + "tsum-valley-trek", duration: "16 Days", price: "$1,790", image: IMG("photo-1464822759023-fed622ff2c3b", 400) },
    { title: "Manaslu–Annapurna Circuit", href: BASE + "manaslu-annapurna-circuit", duration: "22 Days", price: "$2,290", image: IMG("photo-1506905925346-21bda4d32df4", 400) },
  ],
};

export const tsumValley: TrekPackage = {
  slug: "tsum-valley-trek",
  heroImage: IMG("photo-1464822759023-fed622ff2c3b", 1600), heroAlt: "Tsum Valley sacred Buddhist valley Nepal",
  badge: "Cultural Gem", title: "Tsum Valley Trek", tagline: "A sacred Tibetan Buddhist pilgrimage valley only opened in 2008 — ancient gompas, prayer walls and an untouched Himalayan culture virtually no outsiders see.",
  overview: "The Tsum Valley is a sacred Himalayan pilgrimage valley inhabited by the Tsumba people — Tibetan Buddhists who maintain traditions unchanged for centuries. Only opened to trekking in 2008 and limited by restricted area permits, it remains one of the most authentic and least-visited destinations in the entire Himalaya. The valley is lined with ancient gompas (Mu Gompa at 3,700m is the most important), mani stone walls, and prayer flags, with the high peak of Ganesh Himal towering above. This 16-day trek is one of Nepal's most culturally profound journeys.",
  stats: [
    { icon: "clock", label: "Duration", value: "16 Days" },
    { icon: "mountain", label: "Max Altitude", value: "3,700 m" },
    { icon: "users", label: "Group Size", value: "2–12" },
    { icon: "difficulty", label: "Difficulty", value: "Moderate" },
    { icon: "start", label: "Starts From", value: "Kathmandu" },
  ],
  highlights: ["Tsum Valley — one of Nepal's last truly untouched cultural treasures", "Mu Gompa (3,700m) — a magnificent active Buddhist monastery", "Ancient mani stone walls, prayer flags and chortens throughout the valley", "Very limited annual visitors due to restricted area permit quota", "Ganesh Himal (7,422m) views from the upper valley"],
  itinerary: [
    { day: 1, title: "Arrival in Kathmandu (1,400m)", description: "Airport pick-up, hotel and welcome dinner.", altitude: "1,400 m", meals: "Dinner", accommodation: "Hotel" },
    { day: 2, title: "Drive to Soti Khola (700m)", description: "7-hour drive to the Budhi Gandaki trailhead.", altitude: "700 m", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 3, title: "Trek to Machha Khola (900m)", description: "Trek along the Budhi Gandaki.", altitude: "900 m", distance: "12 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 4, title: "Trek to Jagat (1,340m)", description: "Enter the restricted zone.", altitude: "1,340 m", distance: "14 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 5, title: "Trek to Lokpa (2,000m)", description: "Branch off the main circuit and enter the Tsum Valley approach.", altitude: "2,000 m", distance: "12 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 6, title: "Trek to Chhokangparo (3,031m)", description: "Deep into the valley with ancient mani walls lining the trail.", altitude: "3,031 m", distance: "11 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 7, title: "Trek to Nile (3,361m)", description: "Continue up the sacred valley.", altitude: "3,361 m", distance: "9 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 8, title: "Trek to Mu Gompa (3,700m)", description: "Arrive at the most sacred site in the Tsum Valley — a magnificent active monastery.", altitude: "3,700 m", distance: "7 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 9, title: "Explore Mu Gompa — descend to Nile (3,361m)", description: "Morning monastery visit then begin the return.", altitude: "3,361 m", distance: "7 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 10, title: "Trek to Lokpa (2,000m)", description: "Descend the valley.", altitude: "2,000 m", distance: "17 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 11, title: "Trek to Jagat (1,340m)", description: "Rejoin the main circuit trail.", altitude: "1,340 m", distance: "12 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 12, title: "Trek to Namrung (2,630m)", description: "Trek up the main Manaslu circuit.", altitude: "2,630 m", distance: "19 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 13, title: "Trek to Samagaon (3,530m)", description: "Arrive beneath Manaslu.", altitude: "3,530 m", distance: "14 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 14, title: "Trek to Dharapani — drive to Kathmandu", description: "Return via the Larkya La or retrace to Soti Khola and drive.", altitude: "1,400 m", meals: "B/L/D", accommodation: "Hotel" },
    { day: 15, title: "Free day in Kathmandu", description: "Rest and sightseeing.", altitude: "1,400 m", meals: "Breakfast", accommodation: "Hotel" },
    { day: 16, title: "Departure", description: "Transfer to airport.", altitude: "1,400 m", meals: "Breakfast", accommodation: "—" },
  ],
  includes: INC, excludes: EXC, departures: deps("$1,790 pp"),
  usefulInfo: [
    { title: "Best Season", content: "Spring and autumn. The valley is drier than the main Manaslu circuit, making spring very pleasant." },
    { title: "Restricted Access", content: "Only a limited number of trekkers are permitted per day. Book well in advance — permits sell out in spring." },
    { title: "Cultural Respect", content: "The Tsum Valley is a sacred living culture. Photography in monasteries requires permission; dress modestly and be respectful at all religious sites." },
    { title: "No Technical Climbing", content: "Maximum altitude is 3,700m at Mu Gompa — no technical sections required." },
    { title: "Permits", content: "Tsum Valley restricted area permit, MCAP entry and TIMS are all included." },
  ],
  faqs: [
    { q: "Why is Tsum Valley so special?", a: "It is one of Nepal's last genuinely intact Tibetan Buddhist cultural enclaves — rarely visited, deeply spiritual, and visually extraordinary. Few places in Nepal retain this level of authenticity." },
    { q: "Can I combine Tsum Valley with the Manaslu Circuit?", a: "Yes — the most popular combination extends to 20–22 days. See our Manaslu Base Camp package for a combined version." },
    { q: "Is Mu Gompa open to visitors?", a: "Yes — visitors are welcome with respect. The resident monks sometimes perform puja ceremonies for trekkers." },
    { q: "How many visitors per day are permitted?", a: "The daily quota varies but is significantly lower than the main circuit. This keeps the valley genuinely uncrowded." },
    { q: "What is accommodation like in Tsum?", a: "Very simple local homestays and basic lodges — clean and welcoming, with Tsumba food including tsampa (roasted barley), butter tea and simple dal bhat." },
  ],
  altitudeProfile: [
    { day: 1, label: "Kathmandu", altitude: 1400 }, { day: 2, label: "Soti Khola", altitude: 700 }, { day: 5, label: "Lokpa", altitude: 2000 }, { day: 6, label: "Chhokangparo", altitude: 3031 }, { day: 7, label: "Nile", altitude: 3361 }, { day: 8, label: "Mu Gompa", altitude: 3700 }, { day: 10, label: "Lokpa", altitude: 2000 }, { day: 13, label: "Samagaon", altitude: 3530 }, { day: 14, label: "Kathmandu", altitude: 1400 },
  ],
  mapEmbedUrl: "https://maps.google.com/maps?q=Tsum+Valley+Nepal&z=10&output=embed",
  price: "$1,790", breadcrumb: [...BC],
  relatedPackages: [
    { title: "Manaslu Circuit Trek", href: BASE + "manaslu-circuit-trek", duration: "14 Days", price: "$1,590", image: IMG("photo-1529444433747-6e63fd64b7c5", 400) },
    { title: "Manaslu–Annapurna Circuit", href: BASE + "manaslu-annapurna-circuit", duration: "22 Days", price: "$2,290", image: IMG("photo-1506905925346-21bda4d32df4", 400) },
    { title: "Manaslu Base Camp Trek", href: BASE + "manaslu-base-camp-trek", duration: "18 Days", price: "$1,990", image: IMG("photo-1544735716-392fe2489ffa", 400) },
  ],
};

export const manasluAnnapurna: TrekPackage = {
  slug: "manaslu-annapurna-circuit",
  heroImage: IMG("photo-1506905925346-21bda4d32df4", 1600), heroAlt: "Manaslu-Annapurna Circuit combined trek Nepal",
  badge: "Grand Traverse", title: "Manaslu–Annapurna Circuit", tagline: "Two of Nepal's greatest circuits in one — 22 days crossing the Larkya La and the Thorung La for a remarkable dual-circuit Himalayan odyssey.",
  overview: "The Manaslu–Annapurna combined circuit crosses both the Larkya La (5,160m) and the Thorung La (5,416m) in a continuous 22-day route, linking the remote wilderness of the Manaslu Conservation Area to the classic Annapurna Circuit. Beginning in Soti Khola, the route circumnavigates Manaslu, crosses the Larkya La into the Marsyangdi valley, then follows the Annapurna Circuit to the Thorung La and Muktinath. This is one of the longest and most rewarding continuous trekking itineraries in Nepal.",
  stats: [
    { icon: "clock", label: "Duration", value: "22 Days" },
    { icon: "mountain", label: "Max Altitude", value: "5,416 m" },
    { icon: "users", label: "Group Size", value: "2–12" },
    { icon: "difficulty", label: "Difficulty", value: "Strenuous" },
    { icon: "start", label: "Starts From", value: "Kathmandu" },
  ],
  highlights: ["Cross both the Larkya La (5,160m) and the Thorung La (5,416m)", "Complete Manaslu Circuit through restricted wilderness", "Annapurna Circuit through Manang and Mustang plateau", "Two restricted high passes in a single continuous itinerary", "One of the longest and most varied treks in Nepal"],
  itinerary: [
    { day: 1, title: "Arrival in Kathmandu (1,400m)", description: "Airport pick-up, hotel and welcome dinner.", altitude: "1,400 m", meals: "Dinner", accommodation: "Hotel" },
    { day: 2, title: "Drive to Soti Khola — begin Manaslu Circuit", description: "Start the Manaslu approach.", altitude: "700 m", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 7, title: "Samagaon (3,530m) — acclimatisation", description: "Rest day on the Manaslu Circuit.", altitude: "3,530 m", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 10, title: "Larkya Phedi (4,460m)", description: "Final camp before Larkya La.", altitude: "4,460 m", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 11, title: "Cross Larkya La (5,160m) to Bimthang (3,590m)", description: "Cross the first high pass.", altitude: "5,160 m", distance: "14 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 13, title: "Join Annapurna Circuit at Chame (2,670m)", description: "Connect with the Annapurna Circuit at Chame.", altitude: "2,670 m", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 15, title: "Manang (3,519m) — acclimatisation", description: "Rest day on the Annapurna Circuit.", altitude: "3,519 m", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 17, title: "Thorung Phedi (4,450m)", description: "Final camp before Thorung La.", altitude: "4,450 m", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 18, title: "Cross Thorung La (5,416m) to Muktinath (3,760m)", description: "Cross the second high pass.", altitude: "5,416 m", distance: "17 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 19, title: "Trek to Jomsom (2,720m)", description: "Descend to Jomsom.", altitude: "2,720 m", distance: "14 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 20, title: "Fly Jomsom–Pokhara", description: "Morning mountain flight to Pokhara.", altitude: "820 m", meals: "B/L/D", accommodation: "Hotel" },
    { day: 21, title: "Fly / drive to Kathmandu", description: "Return to Kathmandu.", altitude: "1,400 m", meals: "Breakfast", accommodation: "Hotel" },
    { day: 22, title: "Departure", description: "Transfer to airport.", altitude: "1,400 m", meals: "Breakfast", accommodation: "—" },
  ],
  includes: [...INC, "Jomsom–Pokhara domestic flight"], excludes: EXC, departures: deps("$2,290 pp"),
  usefulInfo: [
    { title: "Best Season", content: "Spring and autumn. Both the Larkya La and Thorung La must be crossable." },
    { title: "Two Pass Acclimatisation", content: "Two acclimatisation days (Samagaon and Manang) are essential for safe crossing of both passes. We monitor blood oxygen throughout." },
    { title: "Permits", content: "Manaslu restricted area, MCAP, ACAP and TIMS are all included." },
    { title: "Difficulty", content: "Strenuous — 20 consecutive days of trekking with two major high passes. Very good fitness required." },
    { title: "Variety", content: "The two circuits are complementary — Manaslu's wild, restricted wilderness contrasts beautifully with Annapurna's more developed trail and diverse scenery." },
  ],
  faqs: [
    { q: "Is this the longest trek you offer?", a: "Among the longest — 22 days of continuous trekking. The Everest Three Passes combined with the Rolwaling–Khumbu traverse would be longer, but those require technical skills." },
    { q: "Can I skip one of the passes?", a: "In principle the Thorung La can be bypassed by taking a jeep from Muktinath. The Larkya La is the more remote and rewarding crossing and should not be missed." },
    { q: "How does it compare to doing the circuits separately?", a: "Far more rewarding — the two circuits connect seamlessly and you see a wider range of Nepal's mountain landscapes, cultures and ecosystems in one trip." },
    { q: "What is the accommodation comparison between the circuits?", a: "Manaslu has more basic, authentic lodges; Annapurna has more developed tea houses with better facilities. Both are comfortable for experienced trekkers." },
    { q: "Can I add Tsum Valley?", a: "Yes — adding Tsum Valley from the Manaslu approach extends to 28 days. We can build this for you." },
  ],
  altitudeProfile: [
    { day: 1, label: "Kathmandu", altitude: 1400 }, { day: 7, label: "Samagaon", altitude: 3530 }, { day: 10, label: "Larkya Phedi", altitude: 4460 }, { day: 11, label: "Larkya La", altitude: 5160 }, { day: 11, label: "Bimthang", altitude: 3590 }, { day: 15, label: "Manang", altitude: 3519 }, { day: 17, label: "Thorung Phedi", altitude: 4450 }, { day: 18, label: "Thorung La", altitude: 5416 }, { day: 18, label: "Muktinath", altitude: 3760 }, { day: 19, label: "Jomsom", altitude: 2720 }, { day: 21, label: "Kathmandu", altitude: 1400 },
  ],
  mapEmbedUrl: "https://maps.google.com/maps?q=Manaslu+Circuit+Nepal&z=9&output=embed",
  price: "$2,290", breadcrumb: [...BC],
  relatedPackages: [
    { title: "Manaslu Circuit Trek", href: BASE + "manaslu-circuit-trek", duration: "14 Days", price: "$1,590", image: IMG("photo-1529444433747-6e63fd64b7c5", 400) },
    { title: "Manaslu Base Camp Trek", href: BASE + "manaslu-base-camp-trek", duration: "18 Days", price: "$1,990", image: IMG("photo-1544735716-392fe2489ffa", 400) },
    { title: "Tsum Valley Trek", href: BASE + "tsum-valley-trek", duration: "16 Days", price: "$1,790", image: IMG("photo-1464822759023-fed622ff2c3b", 400) },
  ],
};

export const manasluGanesh: TrekPackage = {
  slug: "manaslu-ganesh-himal",
  heroImage: IMG("photo-1575728252059-db39e3f98f27", 1600), heroAlt: "Manaslu-Ganesh Himal trek, remote Nepal",
  badge: "Remote Route", title: "Manaslu–Ganesh Himal Trek", tagline: "One of Nepal's least-visited trekking corridors — through the Ganesh Himal range into the Manaslu circuit with extraordinary solitude.",
  overview: "The Manaslu–Ganesh Himal route ventures into one of Nepal's least-visited trekking corridors, passing through the Ganesh Himal range from the south and joining the Manaslu circuit from a direction few trekkers ever travel. The route passes through Tamang and Gurung communities living in a genuinely untouched landscape, with views of the entire Ganesh Himal range before reaching the Budhi Gandaki valley and the main Manaslu approach. For adventurous trekkers seeking genuine solitude and an off-grid Himalayan experience, this 20-day route is one of Nepal's finest secrets.",
  stats: [
    { icon: "clock", label: "Duration", value: "20 Days" },
    { icon: "mountain", label: "Max Altitude", value: "5,160 m" },
    { icon: "users", label: "Group Size", value: "2–10" },
    { icon: "difficulty", label: "Difficulty", value: "Strenuous" },
    { icon: "start", label: "Starts From", value: "Kathmandu" },
  ],
  highlights: ["One of Nepal's least-visited trekking corridors — genuine solitude", "Ganesh Himal range views throughout the lower approach", "Undisturbed Tamang and Gurung communities", "Full Manaslu Circuit with Larkya La crossing included", "Adventure trekking at its finest — no crowds, no infrastructure dependence"],
  itinerary: [
    { day: 1, title: "Arrival in Kathmandu (1,400m)", description: "Airport pick-up, hotel and welcome dinner.", altitude: "1,400 m", meals: "Dinner", accommodation: "Hotel" },
    { day: 2, title: "Drive to Arughat (560m)", description: "Drive to the southern Budhi Gandaki access point.", altitude: "560 m", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 3, title: "Trek into the Ganesh Himal foothills", description: "Begin the remote approach through Tamang villages.", altitude: "1,500 m", distance: "14 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 5, title: "Reach Tsum Valley junction (2,000m)", description: "Deep into the remote corridor.", altitude: "2,000 m", distance: "12 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 7, title: "Trek to Namrung (2,630m) via Ganesh Himal approach", description: "Join the main Manaslu Circuit.", altitude: "2,630 m", distance: "16 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 9, title: "Samagaon (3,530m) — acclimatisation", description: "Rest day beneath Manaslu.", altitude: "3,530 m", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 11, title: "Larkya Phedi (4,460m)", description: "Final camp before Larkya La.", altitude: "4,460 m", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 12, title: "Cross Larkya La (5,160m) to Bimthang (3,590m)", description: "Cross the famous Manaslu pass.", altitude: "5,160 m", distance: "14 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 13, title: "Trek to Dharapani (1,860m)", description: "Long descent to the valley.", altitude: "1,860 m", distance: "16 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 14, title: "Drive to Kathmandu", description: "Return drive.", altitude: "1,400 m", meals: "Breakfast", accommodation: "Hotel" },
    { day: 20, title: "Final departure", description: "Days 15–19 are buffer and Kathmandu days. Transfer to airport.", altitude: "1,400 m", meals: "Breakfast", accommodation: "—" },
  ],
  includes: INC, excludes: EXC, departures: deps("$1,990 pp"),
  usefulInfo: [
    { title: "Best Season", content: "Spring and autumn." },
    { title: "Remote Sections", content: "The Ganesh Himal approach sections have very limited facilities — we carry tented camps and full kitchen equipment for these days." },
    { title: "Difficulty", content: "Strenuous — remote terrain, variable trail quality and the Larkya La crossing." },
    { title: "Permits", content: "Manaslu restricted area, MCAP and TIMS are included. Additional local permits may be required for the Ganesh approach section." },
    { title: "Self-Sufficiency", content: "In the Ganesh Himal corridor we operate in full expedition style — tented camps, full kitchen and all supplies carried from the last village." },
  ],
  faqs: [
    { q: "Why is this route so rarely done?", a: "The Ganesh Himal approach corridor has minimal infrastructure and no established trekking lodges. Only agencies with wilderness trekking experience can operate here." },
    { q: "Is the Ganesh Himal approach trail well defined?", a: "The main trail is clear but some sections require local knowledge. Our guides are familiar with the route." },
    { q: "What wildlife is on this route?", a: "Red pandas, Himalayan black bears, leopards (rare), langur monkeys and extraordinary Himalayan birdlife in the lower forested sections." },
    { q: "Can I add Tsum Valley?", a: "In theory yes, but the combined route would be 26+ days and very demanding. Contact us for a custom itinerary." },
    { q: "Is this suitable for first-time Nepal trekkers?", a: "No — the remote approach sections, variable trails and self-sufficient camping require prior long-distance trekking experience." },
  ],
  altitudeProfile: [
    { day: 1, label: "Kathmandu", altitude: 1400 }, { day: 2, label: "Arughat", altitude: 560 }, { day: 5, label: "Tsum junction", altitude: 2000 }, { day: 7, label: "Namrung", altitude: 2630 }, { day: 9, label: "Samagaon", altitude: 3530 }, { day: 11, label: "Larkya Phedi", altitude: 4460 }, { day: 12, label: "Larkya La", altitude: 5160 }, { day: 12, label: "Bimthang", altitude: 3590 }, { day: 13, label: "Dharapani", altitude: 1860 }, { day: 14, label: "Kathmandu", altitude: 1400 },
  ],
  mapEmbedUrl: "https://maps.google.com/maps?q=Ganesh+Himal+Nepal&z=10&output=embed",
  price: "$1,990", breadcrumb: [...BC],
  relatedPackages: [
    { title: "Manaslu Circuit Trek", href: BASE + "manaslu-circuit-trek", duration: "14 Days", price: "$1,590", image: IMG("photo-1529444433747-6e63fd64b7c5", 400) },
    { title: "Tsum Valley Trek", href: BASE + "tsum-valley-trek", duration: "16 Days", price: "$1,790", image: IMG("photo-1464822759023-fed622ff2c3b", 400) },
    { title: "Manaslu–Annapurna Circuit", href: BASE + "manaslu-annapurna-circuit", duration: "22 Days", price: "$2,290", image: IMG("photo-1506905925346-21bda4d32df4", 400) },
  ],
};

export const MANASLU_TREKS: TrekPackage[] = [manasluCircuit, manasluBasecamp, tsumValley, manasluAnnapurna, manasluGanesh];
export function getManasluTrek(slug: string) { return MANASLU_TREKS.find(t => t.slug === slug); }
