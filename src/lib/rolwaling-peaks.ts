import type { ClimbingDetailProps, Departure } from "@/components/shared/ClimbingDetailPage";
export interface PeakPackage extends ClimbingDetailProps { slug: string; }

const BC = [{ label: "Home", href: "/" }, { label: "Peak Climbing", href: "/peak-climbing" }, { label: "Rolwaling Region", href: "/peak-climbing/rolwaling-region" }];
const BASE = "/peak-climbing/rolwaling-region/";
const IMG = (id: string, w = 1200) => `https://images.unsplash.com/${id}?w=${w}&q=80&auto=format&fit=crop`;

const INC = ["Airport transfers", "2 nights 3-star hotel in Kathmandu with breakfast", "All meals throughout", "Tea-house lodges and tented camps", "NMA climbing permit", "Gaurishankar Conservation Area permit and TIMS", "Licensed guide and climbing Sherpa", "Porter service", "All surface transport", "Group climbing gear", "Base camp equipment", "Medical kit, pulse oximeter, emergency oxygen", "Gamow bag", "Summit certificate and map", "All taxes"];
const EXC = ["International airfare", "Nepal visa", "Rescue insurance", "Personal climbing gear", "Personal expenses and tips", "Anything not in cost-includes"];

function deps(price: string): Departure[] {
  return ([["March",22,"Available"],["April",10,"Limited"],["April",28,"Available"],["May",12,"Available"],["September",22,"Available"],["October",10,"Available"],["October",28,"Limited"],["November",12,"Available"]] as [string,number,Departure["status"]][])
    .map(([m,d,s]) => ({ date: `${m} ${d}, 2025`, status: s, price }));
}

/* ── Pachermo 6,273m ── */
export const pachermo: PeakPackage = {
  slug: "pachermo-peak-climbing",
  heroImage: IMG("photo-1486870591958-9b9d0d1dda99", 1600),
  heroAlt: "Pachermo peak, Rolwaling valley Nepal",
  badge: "Most Popular",
  title: "Pachermo Peak Climbing (6,273m)",
  tagline: "The finest trekking peak in the Rolwaling — a technical snow and ice ascent in one of Nepal's most wild and least-visited valleys.",
  overview: "Pachermo (6,273m) is the most popular and rewarding trekking peak in the Rolwaling region, combining a classic snow and ice ascent with one of Nepal's most spectacular and remote approaches. The route follows the Rolwaling valley from Dolakha through dense rhododendron forest and pristine high-altitude pastures to the village of Na, before the glacier approach and high camps on Pachermo's southern slopes. The technical summit ridge — snow and exposed rock — delivers views of Gauri Shankar, Melungtse, and deep into the Khumbu. This 20-day expedition is ideal for intermediate mountaineers seeking technical climbing in a true wilderness setting.",
  stats: [{ icon: "clock", label: "Duration", value: "20 Days" }, { icon: "mountain", label: "Max Altitude", value: "6,273 m" }, { icon: "users", label: "Group Size", value: "2–10" }, { icon: "difficulty", label: "Difficulty", value: "Moderate–Hard" }, { icon: "start", label: "Starts From", value: "Kathmandu" }],
  highlights: ["Summit Pachermo (6,273m) — most popular Rolwaling peak", "Wild and remote approach through the pristine Rolwaling valley", "Snow and ice technical climbing with exposed summit ridge", "Views of Gauri Shankar, Melungtse and the Khumbu peaks", "Tsho Rolpa glacial lake — one of Nepal's most dramatic moraine lakes"],
  itinerary: [
    { day: 1, title: "Arrival in Kathmandu (1,400m)", description: "Airport pick-up, hotel and welcome dinner.", altitude: "1,400 m", meals: "Dinner", accommodation: "Hotel" },
    { day: 2, title: "Drive to Dolakha / Charikot (1,850m)", description: "5–6 hour drive east to Dolakha.", altitude: "1,850 m", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 3, title: "Trek to Simigaon (2,000m)", description: "Begin the Rolwaling trail through forest and farmland.", altitude: "2,000 m", distance: "12 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 4, title: "Trek to Dongang / Shakpa (2,350m)", description: "Continue up the Rolwaling river valley.", altitude: "2,350 m", distance: "13 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 5, title: "Trek to Beding (3,700m)", description: "Enter the upper Rolwaling valley and reach the highest village, Beding.", altitude: "3,700 m", distance: "14 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 6, title: "Acclimatisation in Beding", description: "Rest day with acclimatisation hike above the village.", altitude: "3,700 m", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 7, title: "Trek to Na (4,180m)", description: "Move to the high summer grazing settlement of Na below Tsho Rolpa.", altitude: "4,180 m", distance: "7 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 8, title: "Acclimatisation — Tsho Rolpa Lake (4,580m)", description: "Hike to the dramatic Tsho Rolpa glacial lake for acclimatisation.", altitude: "4,580 m", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 9, title: "Trek to Pachermo Base Camp (5,000m)", description: "Move to base camp below the peak with an afternoon climbing briefing.", altitude: "5,000 m", distance: "7 km", meals: "B/L/D", accommodation: "Tented Camp" },
    { day: 10, title: "Move to High Camp (5,600m)", description: "Climb the glacier to a high camp on the snow slopes.", altitude: "5,600 m", meals: "B/L/D", accommodation: "Tented Camp" },
    { day: 11, title: "Summit Pachermo (6,273m) — descend to Na", description: "Pre-dawn start along snow slopes and the exposed summit ridge. Descend all the way to Na.", altitude: "6,273 m", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 12, title: "Trek to Beding (3,700m)", description: "Descend the valley to Beding.", altitude: "3,700 m", distance: "7 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 13, title: "Trek to Dongang (2,350m)", description: "Continue descent.", altitude: "2,350 m", distance: "14 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 14, title: "Trek to Simigaon — drive to Dolakha", description: "Complete the trek and drive to Dolakha.", altitude: "1,850 m", distance: "12 km + drive", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 15, title: "Drive to Kathmandu", description: "Drive back to Kathmandu.", altitude: "1,400 m", meals: "Breakfast", accommodation: "Hotel" },
    { day: 16, title: "Free day in Kathmandu", description: "Sightseeing or shopping.", altitude: "1,400 m", meals: "Breakfast", accommodation: "Hotel" },
    { day: 20, title: "Final departure", description: "Days 17–19 are buffer days. Transfer to airport.", altitude: "1,400 m", meals: "Breakfast", accommodation: "—" },
  ],
  includes: INC, excludes: EXC, departures: deps("$2,099 pp"),
  usefulInfo: [
    { title: "Best Season", content: "Spring and autumn only. The valley is accessible by road and the glacier in firm condition in these windows." },
    { title: "Experience Required", content: "Some prior high-altitude trekking and basic crampon skills are recommended. The summit ridge is moderately technical and requires care." },
    { title: "Rolwaling Valley", content: "One of Nepal's least-visited major valleys — no mass tourism, authentic village life, extraordinary scenery. The approach is as rewarding as the climb." },
    { title: "Tsho Rolpa", content: "One of Nepal's largest and most dramatic glacial lakes at 4,580m, visited on the acclimatisation day. It is a highlight of the approach." },
    { title: "Permits", content: "NMA Pachermo permit and Gaurishankar Conservation Area entry are included." },
  ],
  faqs: [
    { q: "Is the Rolwaling valley safe to visit?", a: "Yes — it is a well-established trekking area within the Gaurishankar Conservation Area. Trails are clear and guesthouses exist in the main villages." },
    { q: "How technical is the summit ridge?", a: "Moderately technical — snow slopes leading to an exposed rock and snow ridge. Crampons and ice axe are essential; we fix a short rope on the steepest section." },
    { q: "Can I add the Tashi Lapcha crossing to this trip?", a: "Yes — Pachermo is the natural climbing objective on the Tashi Lapcha route linking Rolwaling to the Khumbu. Ask us about the extended 25-day traverse option." },
    { q: "What is the approach like compared to EBC?", a: "Far quieter and wilder — only a few dozen trekking groups per year compared to thousands on the EBC trail. The valley has an end-of-the-world remoteness that is very appealing." },
    { q: "What is the summit view?", a: "Gauri Shankar dominates the view to the south; Melungtse, Khumbu peaks and Tibet stretch north and east. Very few people ever see this combination." },
  ],
  altitudeProfile: [
    { day: 1, label: "Kathmandu", altitude: 1400 }, { day: 2, label: "Dolakha", altitude: 1850 }, { day: 5, label: "Beding", altitude: 3700 }, { day: 7, label: "Na", altitude: 4180 }, { day: 8, label: "Tsho Rolpa", altitude: 4580 }, { day: 9, label: "Base Camp", altitude: 5000 }, { day: 10, label: "High Camp", altitude: 5600 }, { day: 11, label: "Summit", altitude: 6273 }, { day: 12, label: "Beding", altitude: 3700 }, { day: 15, label: "Kathmandu", altitude: 1400 },
  ],
  mapEmbedUrl: "https://maps.google.com/maps?q=Rolwaling+Valley+Nepal&z=10&output=embed",
  price: "$2,099", breadcrumb: [...BC],
  relatedPackages: [
    { title: "Ramdung Go Climbing", href: BASE + "ramdung-go-climbing", duration: "18 Days", price: "$1,799", image: IMG("photo-1575728252059-db39e3f98f27", 400) },
    { title: "Dragkar Go Climbing", href: BASE + "dragkar-go-climbing", duration: "28 Days", price: "$4,999", image: IMG("photo-1544735716-392fe2489ffa", 400) },
    { title: "Tashi Lapcha Pass Trek", href: BASE + "tashi-lapcha-pass", duration: "22 Days", price: "$2,399", image: IMG("photo-1529444433747-6e63fd64b7c5", 400) },
  ],
};

/* ── Ramdung Go 5,925m ── */
export const ramdungGo: PeakPackage = {
  slug: "ramdung-go-climbing",
  heroImage: IMG("photo-1575728252059-db39e3f98f27", 1600),
  heroAlt: "Ramdung Go above the Rolwaling valley, Nepal",
  title: "Ramdung Go Climbing (5,925m)",
  tagline: "An accessible and rewarding Rolwaling peak with moderate snow slopes and dramatic views over Tsho Rolpa and the Gaurishankar massif.",
  overview: "Ramdung Go (5,925m) is a compact and achievable trekking peak above the Rolwaling valley floor, often climbed as an introduction to Rolwaling or as a stepping stone before attempting Pachermo. The moderate snow slopes and straightforward glacier approach make it one of the most accessible 5,900m objectives in Nepal. The summit provides intimate views over Tsho Rolpa glacial lake, Gauri Shankar and the entire upper Rolwaling valley — a view few trekkers ever see.",
  stats: [{ icon: "clock", label: "Duration", value: "18 Days" }, { icon: "mountain", label: "Max Altitude", value: "5,925 m" }, { icon: "users", label: "Group Size", value: "2–10" }, { icon: "difficulty", label: "Difficulty", value: "Moderate" }, { icon: "start", label: "Starts From", value: "Kathmandu" }],
  highlights: ["Summit Ramdung Go (5,925m) — excellent introductory Rolwaling peak", "Moderate snow slopes — no vertical technical sections", "Intimate view over Tsho Rolpa glacial lake from the summit", "Wild Rolwaling valley approach with virtually no other trekkers", "Natural acclimatisation via the Rolwaling valley stages"],
  itinerary: [
    { day: 1, title: "Arrival in Kathmandu (1,400m)", description: "Airport pick-up, hotel and welcome dinner.", altitude: "1,400 m", meals: "Dinner", accommodation: "Hotel" },
    { day: 2, title: "Drive to Dolakha / Charikot (1,850m)", description: "5–6 hour drive to the trailhead.", altitude: "1,850 m", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 3, title: "Trek to Simigaon (2,000m)", description: "Begin the Rolwaling trail.", altitude: "2,000 m", distance: "12 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 4, title: "Trek to Beding (3,700m)", description: "Trek the upper Rolwaling valley to Beding.", altitude: "3,700 m", distance: "24 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 5, title: "Acclimatisation in Beding", description: "Rest with an acclimatisation hike above the village.", altitude: "3,700 m", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 6, title: "Trek to Na (4,180m)", description: "Move to the high summer settlement of Na.", altitude: "4,180 m", distance: "7 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 7, title: "Trek to Ramdung Base Camp (4,800m)", description: "Move to base camp below the peak.", altitude: "4,800 m", distance: "6 km", meals: "B/L/D", accommodation: "Tented Camp" },
    { day: 8, title: "Move to High Camp (5,300m)", description: "Climb to a high camp on the glacier.", altitude: "5,300 m", meals: "B/L/D", accommodation: "Tented Camp" },
    { day: 9, title: "Summit Ramdung Go (5,925m) — descend to Na", description: "Pre-dawn summit push on snow slopes. Descend to Na.", altitude: "5,925 m", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 10, title: "Trek to Beding (3,700m)", description: "Descend to Beding.", altitude: "3,700 m", distance: "7 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 11, title: "Trek to Simigaon — drive to Dolakha", description: "Complete the trek and drive to Dolakha.", altitude: "1,850 m", distance: "24 km + drive", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 12, title: "Drive to Kathmandu", description: "Drive back to Kathmandu.", altitude: "1,400 m", meals: "Breakfast", accommodation: "Hotel" },
    { day: 13, title: "Free day in Kathmandu", description: "Sightseeing or shopping.", altitude: "1,400 m", meals: "Breakfast", accommodation: "Hotel" },
    { day: 18, title: "Final departure", description: "Days 14–17 are buffer days. Transfer to airport.", altitude: "1,400 m", meals: "Breakfast", accommodation: "—" },
  ],
  includes: INC, excludes: EXC, departures: deps("$1,799 pp"),
  usefulInfo: [
    { title: "Best Season", content: "Spring and autumn." },
    { title: "Difficulty", content: "One of the more accessible 5,900m peaks in Nepal — primarily snow slopes with no vertical sections." },
    { title: "Acclimatisation", content: "The Rolwaling Valley approach provides gradual acclimatisation over five days before the summit push." },
    { title: "Rolwaling Access", content: "The valley is reached by road to Dolakha/Charikot (5–6 hours from Kathmandu) then trekking. No domestic flight required." },
    { title: "Permits", content: "NMA Ramdung permit and Gaurishankar Conservation Area entry are included." },
  ],
  faqs: [
    { q: "Is Ramdung good as a first technical peak?", a: "Yes — moderate snow slopes and a manageable summit day make it one of Nepal's better introductory technical peaks, particularly for those wanting a Rolwaling experience." },
    { q: "Can I upgrade to Pachermo after Ramdung?", a: "With extra days, yes. Ramdung is an excellent acclimatisation objective before Pachermo. We can build a combined itinerary on request." },
    { q: "What is the view from the summit?", a: "Tsho Rolpa glacial lake directly below, Gauri Shankar to the south, and the upper Rolwaling valley stretching toward the Tashi Lapcha." },
    { q: "Is the valley accessible year-round?", a: "No — the trail is closed by deep snow in winter and very wet in monsoon. Spring and autumn are the only viable seasons." },
    { q: "How many teams attempt Ramdung per year?", a: "Very few — it is one of Nepal's quieter trekking peaks, seeing perhaps 20–40 climbers annually." },
  ],
  altitudeProfile: [
    { day: 1, label: "Kathmandu", altitude: 1400 }, { day: 2, label: "Dolakha", altitude: 1850 }, { day: 4, label: "Beding", altitude: 3700 }, { day: 6, label: "Na", altitude: 4180 }, { day: 7, label: "Base Camp", altitude: 4800 }, { day: 8, label: "High Camp", altitude: 5300 }, { day: 9, label: "Summit", altitude: 5925 }, { day: 10, label: "Beding", altitude: 3700 }, { day: 12, label: "Kathmandu", altitude: 1400 },
  ],
  mapEmbedUrl: "https://maps.google.com/maps?q=Rolwaling+Valley+Nepal&z=11&output=embed",
  price: "$1,799", breadcrumb: [...BC],
  relatedPackages: [
    { title: "Pachermo Peak Climbing", href: BASE + "pachermo-peak-climbing", duration: "20 Days", price: "$2,099", image: IMG("photo-1486870591958-9b9d0d1dda99", 400) },
    { title: "Yalung Ri", href: BASE + "yalung-ri", duration: "16 Days", price: "$1,599", image: IMG("photo-1565073182887-6bcefbe225b1", 400) },
    { title: "Tashi Lapcha Pass", href: BASE + "tashi-lapcha-pass", duration: "22 Days", price: "$2,399", image: IMG("photo-1529444433747-6e63fd64b7c5", 400) },
  ],
};

/* ── Dragkar Go 6,793m ── */
export const dragkarGo: PeakPackage = {
  slug: "dragkar-go-climbing",
  heroImage: IMG("photo-1544735716-392fe2489ffa", 1600),
  heroAlt: "Dragkar Go (6,793m), upper Rolwaling, Nepal",
  badge: "High Altitude",
  title: "Dragkar Go Climbing (6,793m)",
  tagline: "The highest and most demanding peak in the Rolwaling region — a serious glacier expedition commanding views across the Nepal–Tibet border.",
  overview: "Dragkar Go (6,793m) is the highest objective in the Rolwaling region, sitting at the head of the Drolambau glacier near the Nepal–Tibet border. The route involves sustained glacier travel, steep snow and ice, and high-altitude exposure, demanding full expedition preparation and technical mountaineering skills. The rewards are commensurate: a commanding summit panorama across one of Nepal's most remote landscapes, with Melungtse, Gauri Shankar and the Himalayan chain extending to the horizon.",
  stats: [{ icon: "clock", label: "Duration", value: "28 Days" }, { icon: "mountain", label: "Max Altitude", value: "6,793 m" }, { icon: "users", label: "Group Size", value: "2–6" }, { icon: "difficulty", label: "Difficulty", value: "Very Challenging" }, { icon: "start", label: "Starts From", value: "Kathmandu" }],
  highlights: ["Summit Dragkar Go (6,793m) — highest peak in the Rolwaling region", "Complex Drolambau glacier approach — genuinely remote expedition", "Views across to Tibet from the summit", "Full expedition infrastructure with 1:1 Sherpa ratio", "Combined with the wild Rolwaling valley approach"],
  itinerary: [
    { day: 1, title: "Arrival in Kathmandu (1,400m)", description: "Airport pick-up, hotel and welcome dinner.", altitude: "1,400 m", meals: "Dinner", accommodation: "Hotel" },
    { day: 2, title: "Drive to Dolakha / Charikot", description: "Drive to the Rolwaling trailhead.", altitude: "1,850 m", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 3, title: "Trek to Beding (3,700m)", description: "Trek through the Rolwaling valley to Beding in two stages.", altitude: "3,700 m", distance: "36 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 5, title: "Trek to Na (4,180m)", description: "Move to Na with views of the upper glacier.", altitude: "4,180 m", distance: "7 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 6, title: "Trek to Dragkar Go Base Camp (5,100m)", description: "Climb the Drolambau glacier to base camp.", altitude: "5,100 m", distance: "9 km", meals: "B/L/D", accommodation: "Tented Camp" },
    { day: 7, title: "Acclimatisation at base camp", description: "Rest and explore. Fix lower ropes.", altitude: "5,100 m", meals: "B/L/D", accommodation: "Tented Camp" },
    { day: 8, title: "Establish Camp I (5,800m)", description: "First rotation up the glacier.", altitude: "5,800 m", meals: "B/L/D", accommodation: "Tented Camp" },
    { day: 9, title: "Return to base camp", description: "Acclimatisation rotation.", altitude: "5,100 m", meals: "B/L/D", accommodation: "Tented Camp" },
    { day: 10, title: "Establish Camp II (6,300m)", description: "Second rotation.", altitude: "6,300 m", meals: "B/L/D", accommodation: "Tented Camp" },
    { day: 11, title: "Return to base camp", description: "Rest and weather assessment.", altitude: "5,100 m", meals: "B/L/D", accommodation: "Tented Camp" },
    { day: 12, title: "Weather assessment (3 days)", description: "Monitor the summit window.", altitude: "5,100 m", meals: "B/L/D", accommodation: "Tented Camp" },
    { day: 15, title: "Move to Camp II (6,300m)", description: "Summit bid begins.", altitude: "6,300 m", meals: "B/L/D", accommodation: "Tented Camp" },
    { day: 16, title: "Move to High Camp (6,500m)", description: "High camp.", altitude: "6,500 m", meals: "B/L/D", accommodation: "Tented Camp" },
    { day: 17, title: "Summit Dragkar Go (6,793m) — descend to base camp", description: "Summit push and full descent.", altitude: "6,793 m", meals: "B/L/D", accommodation: "Tented Camp" },
    { day: 18, title: "Trek to Beding (3,700m)", description: "Return trek to Beding.", altitude: "3,700 m", distance: "16 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 19, title: "Trek to Dolakha — drive to Kathmandu", description: "Complete the trek and drive to Kathmandu.", altitude: "1,400 m", distance: "36 km + drive", meals: "B/L/D", accommodation: "Hotel" },
    { day: 20, title: "Free day in Kathmandu", description: "Sightseeing.", altitude: "1,400 m", meals: "Breakfast", accommodation: "Hotel" },
    { day: 28, title: "Final departure", description: "Days 21–27 are buffer days. Transfer to airport.", altitude: "1,400 m", meals: "Breakfast", accommodation: "—" },
  ],
  includes: [...INC, "1:1 climbing Sherpa ratio on all high camps and summit"], excludes: EXC, departures: deps("$4,999 pp"),
  usefulInfo: [
    { title: "Best Season", content: "Spring only. The Drolambau glacier and high camps are most stable in April–May." },
    { title: "Experience Required", content: "Previous 6,000m+ experience with technical glacier climbing. This is an expert-level objective." },
    { title: "Drolambau Glacier", content: "The approach and high camps on the Drolambau are complex and crevassed. All glacier travel is roped." },
    { title: "Acclimatisation", content: "Two rotation cycles provide thorough acclimatisation. Blood oxygen monitored daily above 5,000m." },
    { title: "Permits", content: "NMA Dragkar Go climbing permit and Gaurishankar Conservation Area entry are included." },
  ],
  faqs: [
    { q: "Is Dragkar Go harder than Pachermo?", a: "Yes — Dragkar Go is 500m higher, more remote, and involves more sustained technical glacier travel and high-altitude exposure. It is a serious expedition compared to Pachermo's trekking-peak classification." },
    { q: "How many teams attempt this per year?", a: "Very few — sometimes fewer than five. The glacier approach and high permit quota make it one of Nepal's most exclusive climbing experiences." },
    { q: "Can I combine Pachermo and Dragkar Go?", a: "In theory yes, but the two peaks require separate base camps and additional acclimatisation. We recommend them as separate expeditions unless you have 35+ days available." },
    { q: "What is the summit view?", a: "Tibet stretches north, Melungtse and Gauri Shankar south and west, and the Rolwaling valley far below — one of Nepal's most dramatic summit panoramas." },
    { q: "What gear is needed?", a: "Full high-altitude climbing kit: double boots, 4-season down suit, sleeping bag rated to −30°C, ice tools, crampons. Rentable in Kathmandu." },
  ],
  altitudeProfile: [
    { day: 1, label: "Kathmandu", altitude: 1400 }, { day: 3, label: "Beding", altitude: 3700 }, { day: 5, label: "Na", altitude: 4180 }, { day: 6, label: "Base Camp", altitude: 5100 }, { day: 8, label: "Camp I", altitude: 5800 }, { day: 10, label: "Camp II", altitude: 6300 }, { day: 16, label: "High Camp", altitude: 6500 }, { day: 17, label: "Summit", altitude: 6793 }, { day: 18, label: "Beding", altitude: 3700 }, { day: 19, label: "Kathmandu", altitude: 1400 },
  ],
  mapEmbedUrl: "https://maps.google.com/maps?q=Rolwaling+Himalaya+Nepal&z=10&output=embed",
  price: "$4,999", breadcrumb: [...BC],
  relatedPackages: [
    { title: "Pachermo Peak Climbing", href: BASE + "pachermo-peak-climbing", duration: "20 Days", price: "$2,099", image: IMG("photo-1486870591958-9b9d0d1dda99", 400) },
    { title: "Ramdung Go Climbing", href: BASE + "ramdung-go-climbing", duration: "18 Days", price: "$1,799", image: IMG("photo-1575728252059-db39e3f98f27", 400) },
    { title: "Tashi Lapcha Pass", href: BASE + "tashi-lapcha-pass", duration: "22 Days", price: "$2,399", image: IMG("photo-1529444433747-6e63fd64b7c5", 400) },
  ],
};

/* ── Tashi Lapcha Pass 5,755m ── */
export const tashiLapcha: PeakPackage = {
  slug: "tashi-lapcha-pass",
  heroImage: IMG("photo-1529444433747-6e63fd64b7c5", 1600),
  heroAlt: "Tashi Lapcha pass, linking Rolwaling to the Khumbu, Nepal",
  badge: "Technical Pass",
  title: "Tashi Lapcha Pass (5,755m)",
  tagline: "The legendary high pass linking the wild Rolwaling valley to the Khumbu — a technical, historical crossing used by Sherpas for generations.",
  overview: "The Tashi Lapcha (5,755m) is a legendary high pass linking the Rolwaling valley to the Khumbu, historically used by Sherpa traders and porters. The crossing is a serious technical undertaking — the headwall on the Rolwaling side involves steep fixed ropes above 5,000m — and requires confident glacier and rope skills. This 22-day traverse begins in Dolakha, traverses the full Rolwaling valley via Beding and Na, crosses the Tashi Lapcha into the Khumbu, and ends in Lukla. For adventurous trekkers and mountaineers seeking a unique Nepal crossing, it is one of the finest multi-valley journeys in the Himalaya.",
  stats: [{ icon: "clock", label: "Duration", value: "22 Days" }, { icon: "mountain", label: "Max Altitude", value: "5,755 m" }, { icon: "users", label: "Group Size", value: "2–10" }, { icon: "difficulty", label: "Difficulty", value: "Challenging" }, { icon: "start", label: "Starts From", value: "Kathmandu" }],
  highlights: ["Cross the legendary Tashi Lapcha pass (5,755m)", "Wild Rolwaling valley approach — one of Nepal's least-visited trekking corridors", "Descend into the Khumbu and exit via Thame and Namche", "Historically used by Sherpa traders between the Rolwaling and Khumbu", "A complete Nepal mountain traverse — no retracing of steps"],
  itinerary: [
    { day: 1, title: "Arrival in Kathmandu (1,400m)", description: "Airport pick-up, hotel and welcome dinner.", altitude: "1,400 m", meals: "Dinner", accommodation: "Hotel" },
    { day: 2, title: "Drive to Dolakha / Charikot (1,850m)", description: "Drive to the Rolwaling trailhead.", altitude: "1,850 m", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 3, title: "Trek to Simigaon (2,000m)", description: "Begin the Rolwaling trail.", altitude: "2,000 m", distance: "12 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 4, title: "Trek to Beding (3,700m)", description: "Trek through the Rolwaling valley to Beding.", altitude: "3,700 m", distance: "24 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 5, title: "Acclimatisation in Beding", description: "Rest and acclimatisation hike.", altitude: "3,700 m", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 6, title: "Trek to Na (4,180m)", description: "Move to Na with Tsho Rolpa views.", altitude: "4,180 m", distance: "7 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 7, title: "Trek to Tashi Lapcha Base (4,800m)", description: "Move to the camp below the headwall.", altitude: "4,800 m", distance: "8 km", meals: "B/L/D", accommodation: "Tented Camp" },
    { day: 8, title: "Acclimatisation at base", description: "Rest and climb practice on the fixed ropes.", altitude: "4,800 m", meals: "B/L/D", accommodation: "Tented Camp" },
    { day: 9, title: "Cross Tashi Lapcha (5,755m) to Drolambu (5,000m)", description: "Cross the fixed-rope headwall and descend the Khumbu side to the glacier camp.", altitude: "5,755 m", distance: "10 km", meals: "B/L/D", accommodation: "Tented Camp" },
    { day: 10, title: "Trek to Thame (3,800m)", description: "Descend the glacier and reach the traditional Sherpa village of Thame.", altitude: "3,800 m", distance: "12 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 11, title: "Trek to Namche Bazaar (3,440m)", description: "Reach the Sherpa capital of Namche.", altitude: "3,440 m", distance: "9 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 12, title: "Trek to Phakding (2,610m)", description: "Descend the Dudh Koshi valley toward Lukla.", altitude: "2,610 m", distance: "12 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 13, title: "Trek to Lukla (2,840m)", description: "Final trekking stage and farewell dinner.", altitude: "2,840 m", distance: "7 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 14, title: "Fly to Kathmandu", description: "Morning flight to Kathmandu.", altitude: "1,400 m", meals: "Breakfast", accommodation: "Hotel" },
    { day: 15, title: "Free day in Kathmandu", description: "Sightseeing or shopping.", altitude: "1,400 m", meals: "Breakfast", accommodation: "Hotel" },
    { day: 22, title: "Final departure", description: "Days 16–21 are buffer days. Transfer to airport.", altitude: "1,400 m", meals: "Breakfast", accommodation: "—" },
  ],
  includes: INC, excludes: EXC, departures: deps("$2,399 pp"),
  usefulInfo: [
    { title: "Best Season", content: "Spring and early autumn. The headwall can be very icy; conditions are confirmed before departure." },
    { title: "Technical Skills Required", content: "Fixed-rope ascension, crampon use and basic glacier travel are essential. Prior experience above 5,000m is strongly recommended." },
    { title: "The Headwall", content: "The steep fixed-rope section on the Rolwaling side of the pass is the crux — a committing 200m of steep snow and ice. We carry extra rope and cross only in safe conditions." },
    { title: "Permits", content: "Gaurishankar Conservation Area, Sagarmatha National Park, Khumbu municipality and TIMS are all included." },
    { title: "One-Way Traverse", content: "The itinerary is a complete traverse — Dolakha to Lukla via two entirely different valleys. No retracing of steps." },
  ],
  faqs: [
    { q: "Is this a climbing peak or a trekking pass?", a: "It is a trekking pass with a technical fixed-rope section. No NMA climbing permit is required, but rope and crampon skills are essential." },
    { q: "How steep is the headwall?", a: "About 45–55° on the steepest section — steep enough to require fixed ropes and care, but not vertical. It is the most challenging section of the route." },
    { q: "Can I add Pachermo to this trip?", a: "Yes — Pachermo's base camp is very close to the Tashi Lapcha route. We can add a Pachermo summit attempt with 3–4 extra days." },
    { q: "What happens if the pass is not crossable?", a: "We have an alternative descent back through the Rolwaling valley to Dolakha. Safety always governs the decision." },
    { q: "Is the descent to Thame straightforward?", a: "Once over the pass the descent to the glacier and Thame is on good trail. The Khumbu side is significantly less technical than the Rolwaling headwall." },
  ],
  altitudeProfile: [
    { day: 1, label: "Kathmandu", altitude: 1400 }, { day: 2, label: "Dolakha", altitude: 1850 }, { day: 4, label: "Beding", altitude: 3700 }, { day: 6, label: "Na", altitude: 4180 }, { day: 7, label: "Lapcha Base", altitude: 4800 }, { day: 9, label: "Tashi Lapcha", altitude: 5755 }, { day: 9, label: "Drolambu", altitude: 5000 }, { day: 10, label: "Thame", altitude: 3800 }, { day: 11, label: "Namche", altitude: 3440 }, { day: 13, label: "Lukla", altitude: 2840 }, { day: 14, label: "Kathmandu", altitude: 1400 },
  ],
  mapEmbedUrl: "https://maps.google.com/maps?q=Tashi+Lapcha+Pass+Nepal&z=10&output=embed",
  price: "$2,399", breadcrumb: [...BC],
  relatedPackages: [
    { title: "Pachermo Peak Climbing", href: BASE + "pachermo-peak-climbing", duration: "20 Days", price: "$2,099", image: IMG("photo-1486870591958-9b9d0d1dda99", 400) },
    { title: "Ramdung Go Climbing", href: BASE + "ramdung-go-climbing", duration: "18 Days", price: "$1,799", image: IMG("photo-1575728252059-db39e3f98f27", 400) },
    { title: "Dragkar Go Climbing", href: BASE + "dragkar-go-climbing", duration: "28 Days", price: "$4,999", image: IMG("photo-1544735716-392fe2489ffa", 400) },
  ],
};

/* ── Yalung Ri 5,630m ── */
export const yalungRi: PeakPackage = {
  slug: "yalung-ri",
  heroImage: IMG("photo-1565073182887-6bcefbe225b1", 1600),
  heroAlt: "Yalung Ri above the Rolwaling valley, Nepal",
  title: "Yalung Ri (5,630m)",
  tagline: "An accessible Rolwaling viewpoint and training peak — superb views of Gauri Shankar and the entire upper valley from 5,630m.",
  overview: "Yalung Ri (5,630m) is a moderate ridgeline peak above the Rolwaling valley that serves as an excellent acclimatisation and training objective for teams preparing for Pachermo or the Tashi Lapcha crossing. Its accessible snow and scree slopes require only basic technical skills, while the summit provides sweeping views of Gauri Shankar, the upper Rolwaling valley and the glaciers leading toward the Tashi Lapcha. Combined with the beautiful and virtually crowd-free Rolwaling approach, this 16-day expedition offers outstanding value for time-limited trekkers seeking a genuine Himalayan summit.",
  stats: [{ icon: "clock", label: "Duration", value: "16 Days" }, { icon: "mountain", label: "Max Altitude", value: "5,630 m" }, { icon: "users", label: "Group Size", value: "2–12" }, { icon: "difficulty", label: "Difficulty", value: "Moderate" }, { icon: "start", label: "Starts From", value: "Kathmandu" }],
  highlights: ["Summit Yalung Ri (5,630m) — excellent acclimatisation and training peak", "Views of Gauri Shankar, the Rolwaling glaciers and upper valley", "Moderate ridgeline with no vertical technical sections", "Wild and crowd-free Rolwaling valley approach", "Natural preparation for Pachermo or Tashi Lapcha crossing"],
  itinerary: [
    { day: 1, title: "Arrival in Kathmandu (1,400m)", description: "Airport pick-up, hotel and welcome dinner.", altitude: "1,400 m", meals: "Dinner", accommodation: "Hotel" },
    { day: 2, title: "Drive to Dolakha / Charikot (1,850m)", description: "Drive to the trailhead.", altitude: "1,850 m", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 3, title: "Trek to Simigaon (2,000m)", description: "Begin the Rolwaling trail.", altitude: "2,000 m", distance: "12 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 4, title: "Trek to Beding (3,700m)", description: "Trek the Rolwaling valley in two stages.", altitude: "3,700 m", distance: "24 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 5, title: "Acclimatisation in Beding", description: "Rest with an acclimatisation hike above the village.", altitude: "3,700 m", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 6, title: "Trek to Na (4,180m)", description: "Move to the high summer settlement of Na.", altitude: "4,180 m", distance: "7 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 7, title: "Trek to Yalung Ri Base Camp (4,800m)", description: "Move to base camp below the ridge.", altitude: "4,800 m", distance: "6 km", meals: "B/L/D", accommodation: "Tented Camp" },
    { day: 8, title: "Summit Yalung Ri (5,630m) — descend to Na", description: "Pre-dawn start up the ridge to the summit. Return to Na.", altitude: "5,630 m", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 9, title: "Trek to Beding (3,700m)", description: "Descend to Beding.", altitude: "3,700 m", distance: "7 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 10, title: "Trek to Simigaon — drive to Dolakha", description: "Complete the trek and drive.", altitude: "1,850 m", distance: "24 km + drive", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 11, title: "Drive to Kathmandu", description: "Return to Kathmandu.", altitude: "1,400 m", meals: "Breakfast", accommodation: "Hotel" },
    { day: 12, title: "Free day in Kathmandu", description: "Sightseeing or shopping.", altitude: "1,400 m", meals: "Breakfast", accommodation: "Hotel" },
    { day: 16, title: "Final departure", description: "Days 13–15 are buffer days. Transfer to airport.", altitude: "1,400 m", meals: "Breakfast", accommodation: "—" },
  ],
  includes: INC, excludes: EXC, departures: deps("$1,599 pp"),
  usefulInfo: [
    { title: "Best Season", content: "Spring and autumn." },
    { title: "Difficulty", content: "Moderate ridge hike — no vertical sections. Basic fitness and acclimatisation are the main requirements." },
    { title: "As a Training Peak", content: "Yalung Ri is an excellent objective for teams planning to then attempt Pachermo or the Tashi Lapcha crossing, providing useful altitude adaptation." },
    { title: "Rolwaling Access", content: "Reached by road from Kathmandu — no domestic flight required, making it one of the most convenient Himalayan summits from the capital." },
    { title: "Permits", content: "NMA Yalung Ri permit and Gaurishankar Conservation Area entry are included." },
  ],
  faqs: [
    { q: "Is Yalung Ri suitable for beginners?", a: "Yes — it is one of the more accessible Rolwaling peaks. No prior climbing experience is needed; basic crampons are used on the summit section." },
    { q: "Can I combine Yalung Ri with Pachermo?", a: "Yes — adding Pachermo requires about 5 extra days. Many teams use Yalung Ri as a warm-up before Pachermo. We can build a combined itinerary." },
    { q: "How does it compare to Yala Peak in Langtang?", a: "Very similar in character — a moderate, non-technical ridgeline peak at around 5,500m. Yalung Ri is in a more remote setting with fewer trekkers." },
    { q: "What is the summit day like?", a: "About 7–8 hours round trip from base camp — steep but non-technical, with great views opening up as you gain height on the ridge." },
    { q: "Is the valley accessible year-round?", a: "No — spring and autumn only. Deep snow closes the trail in winter and heavy rain makes conditions unpleasant in monsoon." },
  ],
  altitudeProfile: [
    { day: 1, label: "Kathmandu", altitude: 1400 }, { day: 2, label: "Dolakha", altitude: 1850 }, { day: 4, label: "Beding", altitude: 3700 }, { day: 6, label: "Na", altitude: 4180 }, { day: 7, label: "Base Camp", altitude: 4800 }, { day: 8, label: "Summit", altitude: 5630 }, { day: 9, label: "Beding", altitude: 3700 }, { day: 11, label: "Kathmandu", altitude: 1400 },
  ],
  mapEmbedUrl: "https://maps.google.com/maps?q=Rolwaling+Valley+Nepal&z=11&output=embed",
  price: "$1,599", breadcrumb: [...BC],
  relatedPackages: [
    { title: "Pachermo Peak Climbing", href: BASE + "pachermo-peak-climbing", duration: "20 Days", price: "$2,099", image: IMG("photo-1486870591958-9b9d0d1dda99", 400) },
    { title: "Ramdung Go Climbing", href: BASE + "ramdung-go-climbing", duration: "18 Days", price: "$1,799", image: IMG("photo-1575728252059-db39e3f98f27", 400) },
    { title: "Tashi Lapcha Pass", href: BASE + "tashi-lapcha-pass", duration: "22 Days", price: "$2,399", image: IMG("photo-1529444433747-6e63fd64b7c5", 400) },
  ],
};

export const ROLWALING_PEAKS: PeakPackage[] = [pachermo, ramdungGo, dragkarGo, tashiLapcha, yalungRi];
export function getRolwalingPeak(slug: string) { return ROLWALING_PEAKS.find(p => p.slug === slug); }
