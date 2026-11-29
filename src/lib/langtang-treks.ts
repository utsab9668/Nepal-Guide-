import type { ClimbingDetailProps, Departure } from "@/components/shared/ClimbingDetailPage";
export interface TrekPackage extends ClimbingDetailProps { slug: string; }

const BC = [{ label: "Home", href: "/" }, { label: "Trekking", href: "/trekking" }, { label: "Langtang Region", href: "/trekking/langtang-region" }];
const BASE = "/trekking/langtang-region/";
const IMG = (id: string, w = 1200) => `https://images.unsplash.com/${id}?w=${w}&q=80&auto=format&fit=crop`;

const INC = ["Airport transfers", "2 nights 3-star hotel in Kathmandu with breakfast", "All meals throughout", "Tea-house lodges", "Licensed trekking guide", "Porter service", "Langtang National Park entry and TIMS card", "All surface transport", "First-aid kit", "Trekking map", "All taxes"];
const EXC = ["International airfare", "Nepal visa", "Rescue insurance", "Personal expenses and tips", "Anything not in cost-includes"];
function deps(price: string): Departure[] {
  return ([["March",18,"Available"],["April",5,"Limited"],["April",22,"Available"],["May",8,"Available"],["September",18,"Available"],["October",5,"Available"],["October",22,"Limited"],["November",8,"Available"]] as [string,number,Departure["status"]][]).map(([m,d,s]) => ({ date: `${m} ${d}, 2025`, status: s, price }));
}

export const langtangValley: TrekPackage = {
  slug: "langtang-valley-trek",
  heroImage: IMG("photo-1506905925346-21bda4d32df4", 1600), heroAlt: "Langtang Valley trek Nepal",
  badge: "Most Popular", title: "Langtang Valley Trek", tagline: "A dramatic glacial valley beneath Langtang Lirung — 8 days through Tamang villages to Kyanjin Gompa at 3,870m, only 5–6 hours from Kathmandu.",
  overview: "The Langtang Valley trek is one of Nepal's finest short Himalayan treks and the most popular in the region. The route follows a dramatic glacial valley beneath the towering walls of Langtang Lirung (7,246m) through forests alive with red pandas, traditional Tamang villages, and high yak pastures to reach Kyanjin Gompa at 3,870m. With only a 5–6 hour road journey from Kathmandu to the trailhead at Syabrubesi, Langtang is an ideal trek for those with limited time who want an authentic, uncrowded Himalayan experience.",
  stats: [
    { icon: "clock", label: "Duration", value: "8 Days" },
    { icon: "mountain", label: "Max Altitude", value: "4,773 m" },
    { icon: "users", label: "Group Size", value: "2–16" },
    { icon: "difficulty", label: "Difficulty", value: "Moderate" },
    { icon: "start", label: "Starts From", value: "Kathmandu" },
  ],
  highlights: ["Kyanjin Gompa at 3,870m — a beautiful high-altitude monastery village", "Langtang Lirung (7,246m) towering directly above the valley", "Optional Kyanjin Ri (4,773m) for a sweeping acclimatisation view", "Red pandas, Himalayan tahr and exotic bird life on the approach forest", "Only 5–6 hours by road from Kathmandu — no domestic flight required"],
  itinerary: [
    { day: 1, title: "Arrival in Kathmandu (1,400m)", description: "Airport pick-up, hotel and welcome dinner.", altitude: "1,400 m", meals: "Dinner", accommodation: "Hotel" },
    { day: 2, title: "Drive to Syabrubesi (1,460m)", description: "5–6 hour drive through the Trishuli valley to the trailhead.", altitude: "1,460 m", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 3, title: "Trek to Lama Hotel (2,470m)", description: "Climb through dense forest above the Langtang river gorge.", altitude: "2,470 m", distance: "12 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 4, title: "Trek to Langtang Village (3,430m)", description: "Forest gives way to open yak pastures and the valley widens dramatically.", altitude: "3,430 m", distance: "11 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 5, title: "Trek to Kyanjin Gompa (3,870m)", description: "Arrive at the highest settlement beneath Langtang Lirung. Visit the monastery and cheese factory.", altitude: "3,870 m", distance: "7 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 6, title: "Acclimatisation — Kyanjin Ri (4,773m)", description: "Optional hike to Kyanjin Ri for a 360° panorama of Langtang Lirung, Dorje Lakpa, and the Tibetan plateau.", altitude: "4,773 m", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 7, title: "Trek to Syabrubesi (1,460m)", description: "Descend the full valley in a long but rewarding day.", altitude: "1,460 m", distance: "25 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 8, title: "Drive to Kathmandu — departure", description: "5–6 hour drive back to Kathmandu. Trip concludes.", altitude: "1,400 m", meals: "Breakfast", accommodation: "—" },
  ],
  includes: INC, excludes: EXC, departures: deps("$849 pp"),
  usefulInfo: [
    { title: "Best Season", content: "Spring and autumn. The valley was rebuilt after the 2015 earthquake and lodges are now fully restored." },
    { title: "No Domestic Flight", content: "Langtang is reached by road — no weather-dependent mountain flights. This makes it very reliable for tight schedules." },
    { title: "Tamang Culture", content: "The Langtang valley is home to the Tamang people, who maintain a distinct Buddhist culture with beautiful gompas and mani walls throughout the route." },
    { title: "Red Pandas", content: "The forest between Syabrubesi and Lama Hotel is one of the best places in Nepal to spot wild red pandas — keep an eye on the trees above the trail." },
    { title: "Permits", content: "Langtang National Park entry and TIMS card are both included." },
  ],
  faqs: [
    { q: "Is Langtang safe after the 2015 earthquake?", a: "Yes — Langtang Village was rebuilt and all lodges are fully operational. The trail is safe and the local community has recovered." },
    { q: "Can I see red pandas?", a: "They are present in the lower forest (days 3–4) but are shy and mostly nocturnal. Early morning is the best time." },
    { q: "Is the road drive safe?", a: "The road to Syabrubesi is a standard Nepali mountain highway. We depart early to avoid afternoon traffic." },
    { q: "Can I add Yala Peak?", a: "Yes — adding Yala Peak climbing extends the trip to 10 days. See our Yala Peak Climbing package." },
    { q: "Is Kyanjin Ri optional or included?", a: "It is an included optional day hike on Day 6. All clients who are acclimatised well are encouraged to do it." },
  ],
  altitudeProfile: [
    { day: 1, label: "Kathmandu", altitude: 1400 }, { day: 2, label: "Syabrubesi", altitude: 1460 }, { day: 3, label: "Lama Hotel", altitude: 2470 }, { day: 4, label: "Langtang", altitude: 3430 }, { day: 5, label: "Kyanjin", altitude: 3870 }, { day: 6, label: "Kyanjin Ri", altitude: 4773 }, { day: 7, label: "Syabrubesi", altitude: 1460 }, { day: 8, label: "Kathmandu", altitude: 1400 },
  ],
  mapEmbedUrl: "https://maps.google.com/maps?q=Langtang+Valley+Nepal&z=11&output=embed",
  price: "$849", breadcrumb: [...BC],
  relatedPackages: [
    { title: "Gosainkund Trek", href: BASE + "gosainkund-trek", duration: "7 Days", price: "$699", image: IMG("photo-1544735716-392fe2489ffa", 400) },
    { title: "Tamang Heritage Trail", href: BASE + "tamang-heritage-trail", duration: "8 Days", price: "$749", image: IMG("photo-1529444433747-6e63fd64b7c5", 400) },
    { title: "Langtang–Helambu–Gosainkund", href: BASE + "langtang-helambu-gosainkund", duration: "14 Days", price: "$1,290", image: IMG("photo-1575728252059-db39e3f98f27", 400) },
  ],
};

export const gosainkund: TrekPackage = {
  slug: "gosainkund-trek",
  heroImage: IMG("photo-1544735716-392fe2489ffa", 1600), heroAlt: "Gosainkund sacred lakes trek Nepal",
  badge: "Sacred Lakes", title: "Gosainkund Trek", tagline: "A 7-day pilgrimage to sacred alpine lakes at 4,380m — through rhododendron forests, ridge-line teahouses and the holy Gosainkund lake.",
  overview: "The Gosainkund trek climbs through lush rhododendron forest above the Trishuli valley to a cluster of sacred alpine lakes at 4,380m — Gosainkund, Bhairab Kund and Saraswati Kund — that hold deep significance in Hindu and Buddhist mythology. Lord Shiva is said to have created the lake by piercing a glacier with his trident. The route passes through Dhunche, Sing Gompa (a yak-cheese factory), and Lauribina La before reaching the lake. The return via Helambu is optional.",
  stats: [
    { icon: "clock", label: "Duration", value: "7 Days" },
    { icon: "mountain", label: "Max Altitude", value: "4,380 m" },
    { icon: "users", label: "Group Size", value: "2–14" },
    { icon: "difficulty", label: "Difficulty", value: "Moderate" },
    { icon: "start", label: "Starts From", value: "Kathmandu" },
  ],
  highlights: ["Gosainkund sacred lake (4,380m) — one of Nepal's most sacred Hindu sites", "Janaibeshi / Janai Purnima festival — thousands of pilgrims in August", "Dense rhododendron and bamboo forest on the approach", "Sing Gompa yak-cheese factory visit", "Optional Lauribina La crossing to continue into Helambu"],
  itinerary: [
    { day: 1, title: "Arrival in Kathmandu (1,400m)", description: "Airport pick-up, hotel and welcome dinner.", altitude: "1,400 m", meals: "Dinner", accommodation: "Hotel" },
    { day: 2, title: "Drive to Dhunche (1,950m)", description: "4–5 hour drive to the Langtang region gateway.", altitude: "1,950 m", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 3, title: "Trek to Sing Gompa (3,330m)", description: "Climb through rhododendron and bamboo forest to the cheese-factory monastery.", altitude: "3,330 m", distance: "10 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 4, title: "Trek to Gosainkund (4,380m)", description: "Climb through exposed ridgeline to the sacred lake cluster.", altitude: "4,380 m", distance: "8 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 5, title: "Explore Gosainkund — descend to Sing Gompa", description: "Morning at the lake, then descend.", altitude: "3,330 m", distance: "8 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 6, title: "Trek to Dhunche — drive to Kathmandu", description: "Descend to Dhunche and drive back to Kathmandu.", altitude: "1,400 m", distance: "10 km + drive", meals: "B/L/D", accommodation: "Hotel" },
    { day: 7, title: "Departure", description: "Transfer to airport for onward flight.", altitude: "1,400 m", meals: "Breakfast", accommodation: "—" },
  ],
  includes: INC, excludes: EXC, departures: deps("$699 pp"),
  usefulInfo: [
    { title: "Best Season", content: "Spring and autumn for clear views. August (Janai Purnima festival) is the most atmospheric time — thousands of pilgrims at the lake." },
    { title: "Religious Significance", content: "Gosainkund is one of Nepal's most sacred Hindu lakes, associated with Lord Shiva. Respect is required — no littering or loud behaviour at the lake." },
    { title: "Difficulty", content: "Moderate — the main challenge is the altitude at 4,380m. No technical climbing required." },
    { title: "Cheese Factory", content: "Sing Gompa has a yak-cheese factory producing excellent hard cheese — a unique Himalayan stop." },
    { title: "Extending to Helambu", content: "The Lauribina La crossing from Gosainkund into Helambu adds 2–3 days and is a beautiful extension." },
  ],
  faqs: [
    { q: "Can non-Hindus visit Gosainkund?", a: "Yes — the lake is open to all visitors. Please show respect for the religious site by not swimming or littering." },
    { q: "Is August a good time to visit?", a: "The Janai Purnima festival (usually August full moon) draws thousands of pilgrims — a spectacular cultural experience but very crowded. Contact us to plan around it." },
    { q: "How cold does it get at the lake?", a: "At 4,380m nights can drop below 0°C even in spring. Bring a warm sleeping bag (or we can arrange rental)." },
    { q: "Can I combine Gosainkund with the Langtang Valley?", a: "Yes — the two are linked by trail. See our Langtang–Helambu–Gosainkund combination package." },
    { q: "Is the road to Dhunche reliable?", a: "It is a standard Nepali mountain highway. We depart early. Landslips are possible in monsoon — not recommended in heavy rain." },
  ],
  altitudeProfile: [
    { day: 1, label: "Kathmandu", altitude: 1400 }, { day: 2, label: "Dhunche", altitude: 1950 }, { day: 3, label: "Sing Gompa", altitude: 3330 }, { day: 4, label: "Gosainkund", altitude: 4380 }, { day: 5, label: "Sing Gompa", altitude: 3330 }, { day: 6, label: "Kathmandu", altitude: 1400 },
  ],
  mapEmbedUrl: "https://maps.google.com/maps?q=Gosainkund+Lake+Nepal&z=11&output=embed",
  price: "$699", breadcrumb: [...BC],
  relatedPackages: [
    { title: "Langtang Valley Trek", href: BASE + "langtang-valley-trek", duration: "8 Days", price: "$849", image: IMG("photo-1506905925346-21bda4d32df4", 400) },
    { title: "Helambu Circuit", href: BASE + "helambu-circuit", duration: "8 Days", price: "$749", image: IMG("photo-1464822759023-fed622ff2c3b", 400) },
    { title: "Langtang–Helambu–Gosainkund", href: BASE + "langtang-helambu-gosainkund", duration: "14 Days", price: "$1,290", image: IMG("photo-1575728252059-db39e3f98f27", 400) },
  ],
};

export const helambu: TrekPackage = {
  slug: "helambu-circuit",
  heroImage: IMG("photo-1464822759023-fed622ff2c3b", 1600), heroAlt: "Helambu Circuit trek near Kathmandu Nepal",
  badge: "Close to Kathmandu", title: "Helambu Circuit", tagline: "An 8-day cultural circuit through Sherpa and Tamang villages north of Kathmandu — colourful monasteries, terraced farmland and distant Himalayan views.",
  overview: "The Helambu Circuit winds through the hills immediately north of Kathmandu, passing through traditional Sherpa and Tamang villages decorated with colourful prayer flags, ancient monasteries, and terraced farmland. It is an ideal trek for those who want an authentic cultural and mountain experience without the high altitude of Langtang or Everest — maximum elevation is around 3,650m at Tharepati. The circuit can be done as a full loop or combined with the Gosainkund or Langtang routes via the Lauribina La pass.",
  stats: [
    { icon: "clock", label: "Duration", value: "8 Days" },
    { icon: "mountain", label: "Max Altitude", value: "3,650 m" },
    { icon: "users", label: "Group Size", value: "2–16" },
    { icon: "difficulty", label: "Difficulty", value: "Easy–Moderate" },
    { icon: "start", label: "Starts From", value: "Kathmandu" },
  ],
  highlights: ["Beautiful Sherpa and Tamang villages with colourful monasteries", "Tharepati (3,650m) viewpoint with distant Himalayan panoramas", "No major altitude acclimatisation required", "Circuit loops back to Kathmandu — no retracing", "Good option when other regions are closed by weather"],
  itinerary: [
    { day: 1, title: "Arrival in Kathmandu (1,400m)", description: "Airport pick-up, hotel and welcome dinner.", altitude: "1,400 m", meals: "Dinner", accommodation: "Hotel" },
    { day: 2, title: "Drive to Sundarijal, trek to Pati Bhanjyang (1,770m)", description: "Drive to the trailhead and begin the Helambu trail.", altitude: "1,770 m", distance: "10 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 3, title: "Trek to Chisapani (2,215m)", description: "Climb through forest to the ridge village of Chisapani.", altitude: "2,215 m", distance: "8 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 4, title: "Trek to Kutumsang (2,470m)", description: "Continue along the ridge with increasingly open views.", altitude: "2,470 m", distance: "12 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 5, title: "Trek to Tharepati (3,650m)", description: "Climb to the highest point of the circuit with Himalayan views.", altitude: "3,650 m", distance: "10 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 6, title: "Trek to Tarkeghyang (2,590m)", description: "Descend to the traditional Sherpa village of Tarkeghyang.", altitude: "2,590 m", distance: "10 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 7, title: "Trek to Melamchi Pul Bazaar (870m)", description: "Descend to the valley road access.", altitude: "870 m", distance: "16 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 8, title: "Drive to Kathmandu — departure", description: "2-hour drive back to Kathmandu.", altitude: "1,400 m", meals: "Breakfast", accommodation: "—" },
  ],
  includes: INC, excludes: EXC, departures: deps("$749 pp"),
  usefulInfo: [
    { title: "Best Season", content: "Year-round — the lower altitude makes it accessible in winter. Best views in spring and autumn." },
    { title: "No High Altitude", content: "Maximum elevation is 3,650m — no acclimatisation stops required. Good for trekkers worried about altitude." },
    { title: "Cultural Experience", content: "The villages of Tarkeghyang and Sermathang are traditional Sherpa communities rarely visited by trekkers — genuine cultural immersion." },
    { title: "Circuit Route", content: "The itinerary is a true circuit — starting and ending near Kathmandu with no backtracking." },
    { title: "Combining with Gosainkund", content: "Continuing over the Lauribina La from Tharepati into the Gosainkund area adds 3 days and significant altitude. See our combination package." },
  ],
  faqs: [
    { q: "Can I do Helambu in winter?", a: "Yes — the lower altitude (max 3,650m) makes it one of Nepal's most winter-friendly treks. Snow at Tharepati is possible in January–February but trails remain open." },
    { q: "Is the circuit a full loop?", a: "Yes — you start near Sundarijal (north-east Kathmandu) and end at Melamchi Pul Bazaar for a drive back. No section is repeated." },
    { q: "How far is the trailhead from Kathmandu?", a: "About 1.5 hours by car to Sundarijal — very convenient." },
    { q: "What is Tarkeghyang like?", a: "A beautiful traditional Sherpa village with an active monastery, stone houses and excellent mountain views — one of the highlights of the circuit." },
    { q: "Can children do this trek?", a: "Yes — healthy, fit children 10+ can manage the Helambu Circuit with appropriate pacing. The moderate altitude and shorter daily stages make it family-friendly." },
  ],
  altitudeProfile: [
    { day: 1, label: "Kathmandu", altitude: 1400 }, { day: 2, label: "Pati Bhanjyang", altitude: 1770 }, { day: 3, label: "Chisapani", altitude: 2215 }, { day: 4, label: "Kutumsang", altitude: 2470 }, { day: 5, label: "Tharepati", altitude: 3650 }, { day: 6, label: "Tarkeghyang", altitude: 2590 }, { day: 7, label: "Melamchi", altitude: 870 }, { day: 8, label: "Kathmandu", altitude: 1400 },
  ],
  mapEmbedUrl: "https://maps.google.com/maps?q=Helambu+Circuit+Nepal&z=11&output=embed",
  price: "$749", breadcrumb: [...BC],
  relatedPackages: [
    { title: "Gosainkund Trek", href: BASE + "gosainkund-trek", duration: "7 Days", price: "$699", image: IMG("photo-1544735716-392fe2489ffa", 400) },
    { title: "Langtang Valley Trek", href: BASE + "langtang-valley-trek", duration: "8 Days", price: "$849", image: IMG("photo-1506905925346-21bda4d32df4", 400) },
    { title: "Tamang Heritage Trail", href: BASE + "tamang-heritage-trail", duration: "8 Days", price: "$749", image: IMG("photo-1529444433747-6e63fd64b7c5", 400) },
  ],
};

export const langtangHelambuGosainkund: TrekPackage = {
  slug: "langtang-helambu-gosainkund",
  heroImage: IMG("photo-1575728252059-db39e3f98f27", 1600), heroAlt: "Langtang Helambu Gosainkund combined trek Nepal",
  badge: "Complete Experience", title: "Langtang–Helambu–Gosainkund Trek", tagline: "The definitive Langtang region experience — 14 days linking the glacier valley, the sacred lakes and the cultural Helambu hills in one continuous journey.",
  overview: "This 14-day combination links all three major Langtang trekking areas in a single itinerary: the dramatic Langtang Valley to Kyanjin Gompa, a traverse across the high Lauribina La pass (4,610m) through the Gosainkund sacred lakes, and a descent through the Sherpa and Tamang villages of Helambu. The route crosses diverse terrain, cultures and altitudes — from glaciated high mountains to cultural ridge walking — making it the most complete and rewarding trek available in the Langtang region.",
  stats: [
    { icon: "clock", label: "Duration", value: "14 Days" },
    { icon: "mountain", label: "Max Altitude", value: "4,773 m" },
    { icon: "users", label: "Group Size", value: "2–14" },
    { icon: "difficulty", label: "Difficulty", value: "Challenging" },
    { icon: "start", label: "Starts From", value: "Kathmandu" },
  ],
  highlights: ["Kyanjin Gompa and Kyanjin Ri above the Langtang glacier", "Gosainkund sacred lakes (4,380m)", "Lauribina La pass (4,610m) — linking all three areas", "Helambu Sherpa villages and monasteries", "Complete Langtang region traverse — no retracing"],
  itinerary: [
    { day: 1, title: "Arrival in Kathmandu (1,400m)", description: "Airport pick-up, hotel and welcome dinner.", altitude: "1,400 m", meals: "Dinner", accommodation: "Hotel" },
    { day: 2, title: "Drive to Syabrubesi (1,460m)", description: "5–6 hour drive to the Langtang trailhead.", altitude: "1,460 m", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 3, title: "Trek to Lama Hotel (2,470m)", description: "Climb through forest above the river gorge.", altitude: "2,470 m", distance: "12 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 4, title: "Trek to Langtang Village (3,430m)", description: "Valley opens beneath the great peaks.", altitude: "3,430 m", distance: "11 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 5, title: "Trek to Kyanjin Gompa (3,870m)", description: "Arrive at the highest settlement.", altitude: "3,870 m", distance: "7 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 6, title: "Acclimatisation — Kyanjin Ri (4,773m)", description: "Acclimatisation hike for panoramic views.", altitude: "4,773 m", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 7, title: "Trek to Ghoda Tabela (3,000m)", description: "Begin the traverse, descending toward the Gosainkund route.", altitude: "3,000 m", distance: "12 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 8, title: "Trek to Sing Gompa (3,330m)", description: "Reach the cheese factory monastery.", altitude: "3,330 m", distance: "10 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 9, title: "Trek to Gosainkund (4,380m)", description: "Climb to the sacred lake cluster.", altitude: "4,380 m", distance: "8 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 10, title: "Cross Lauribina La (4,610m) to Tharepati (3,650m)", description: "Cross the Lauribina La pass into Helambu.", altitude: "4,610 m", distance: "10 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 11, title: "Trek to Tarkeghyang (2,590m)", description: "Descend to the Sherpa village of Tarkeghyang.", altitude: "2,590 m", distance: "10 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 12, title: "Trek to Melamchi Pul Bazaar (870m)", description: "Long descent to the valley road access.", altitude: "870 m", distance: "16 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 13, title: "Drive to Kathmandu", description: "2-hour drive back to Kathmandu.", altitude: "1,400 m", meals: "Breakfast", accommodation: "Hotel" },
    { day: 14, title: "Departure", description: "Transfer to airport for onward flight.", altitude: "1,400 m", meals: "Breakfast", accommodation: "—" },
  ],
  includes: INC, excludes: EXC, departures: deps("$1,290 pp"),
  usefulInfo: [
    { title: "Best Season", content: "Spring and autumn. The Lauribina La can be snowed in; we confirm conditions before the pass crossing." },
    { title: "Difficulty", content: "Challenging — 12 consecutive trekking days with significant altitude variation including one day at 4,773m and a 4,610m pass crossing." },
    { title: "The Traverse", content: "This is the only major Himalayan trek that links three distinct cultural zones — Tamang/Langtang, Tibetan Buddhist/Gosainkund, and Sherpa/Helambu — in a single continuous route." },
    { title: "No Backtracking", content: "Start at Syabrubesi and end at Melamchi Pul — a complete traverse with every day on new ground." },
    { title: "Acclimatisation", content: "Three nights above 3,800m (Kyanjin Gompa, Sing Gompa and Gosainkund) provide natural acclimatisation for the Lauribina La crossing." },
  ],
  faqs: [
    { q: "Is this the right trek for a first visit to Nepal?", a: "It is a good choice for experienced trekkers on a first Nepal trip. First-timers with limited hiking experience should start with the standard Langtang Valley or Gosainkund routes." },
    { q: "How does the Lauribina La compare to other high passes?", a: "At 4,610m it is below the Three Passes or Thorung La in altitude but requires care in snow. It is well-trodden in spring and autumn." },
    { q: "Can I add Yala Peak?", a: "Yes — adding a Yala Peak summit extends the trip to 16 days. Very rewarding in combination." },
    { q: "What is the accommodation like on the traverse sections?", a: "Variable — good quality in Langtang, basic in Sing Gompa and Gosainkund, then good again in Helambu. We always have warm blankets and supplementary layers." },
    { q: "Is the trek circular?", a: "It is a traverse — start near Kathmandu (via Syabrubesi) and end near Kathmandu (via Melamchi Pul). No section is repeated." },
  ],
  altitudeProfile: [
    { day: 1, label: "Kathmandu", altitude: 1400 }, { day: 2, label: "Syabrubesi", altitude: 1460 }, { day: 4, label: "Langtang", altitude: 3430 }, { day: 5, label: "Kyanjin", altitude: 3870 }, { day: 6, label: "Kyanjin Ri", altitude: 4773 }, { day: 8, label: "Sing Gompa", altitude: 3330 }, { day: 9, label: "Gosainkund", altitude: 4380 }, { day: 10, label: "Lauribina La", altitude: 4610 }, { day: 10, label: "Tharepati", altitude: 3650 }, { day: 11, label: "Tarkeghyang", altitude: 2590 }, { day: 13, label: "Kathmandu", altitude: 1400 },
  ],
  mapEmbedUrl: "https://maps.google.com/maps?q=Langtang+National+Park+Nepal&z=10&output=embed",
  price: "$1,290", breadcrumb: [...BC],
  relatedPackages: [
    { title: "Langtang Valley Trek", href: BASE + "langtang-valley-trek", duration: "8 Days", price: "$849", image: IMG("photo-1506905925346-21bda4d32df4", 400) },
    { title: "Gosainkund Trek", href: BASE + "gosainkund-trek", duration: "7 Days", price: "$699", image: IMG("photo-1544735716-392fe2489ffa", 400) },
    { title: "Helambu Circuit", href: BASE + "helambu-circuit", duration: "8 Days", price: "$749", image: IMG("photo-1464822759023-fed622ff2c3b", 400) },
  ],
};

export const tamangHeritage: TrekPackage = {
  slug: "tamang-heritage-trail",
  heroImage: IMG("photo-1529444433747-6e63fd64b7c5", 1600), heroAlt: "Tamang Heritage Trail, Langtang region Nepal",
  badge: "Cultural Immersion", title: "Tamang Heritage Trail", tagline: "An 8-day community-managed cultural trail through the Tamang heartland — ancient gompas, traditional villages and Himalayan views away from the crowds.",
  overview: "The Tamang Heritage Trail is a culturally rich community-developed trekking route through the lower Langtang region, passing through traditional Tamang villages, ancient gompas, Mani walls and community forests managed by the local communities. Developed specifically to bring trekking revenue directly to Tamang families, it is one of Nepal's most socially impactful treks — your trek fees fund local schools and health care. The route reaches a maximum altitude of around 3,000m, making it accessible year-round and suitable for all fitness levels.",
  stats: [
    { icon: "clock", label: "Duration", value: "8 Days" },
    { icon: "mountain", label: "Max Altitude", value: "3,000 m" },
    { icon: "users", label: "Group Size", value: "2–14" },
    { icon: "difficulty", label: "Difficulty", value: "Easy" },
    { icon: "start", label: "Starts From", value: "Kathmandu" },
  ],
  highlights: ["Traditional Tamang villages rarely visited by western trekkers", "Ancient gompas, mani walls and Buddhist culture throughout", "Community-managed trek with direct local benefit", "Low altitude (max 3,000m) — accessible year-round", "Intimate cultural experience well away from the main trekking highways"],
  itinerary: [
    { day: 1, title: "Arrival in Kathmandu (1,400m)", description: "Airport pick-up, hotel and welcome dinner.", altitude: "1,400 m", meals: "Dinner", accommodation: "Hotel" },
    { day: 2, title: "Drive to Syabrubesi (1,460m)", description: "Drive to the Langtang gateway town.", altitude: "1,460 m", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 3, title: "Trek to Gatlang (2,238m)", description: "Begin the heritage trail to the traditional Tamang village of Gatlang.", altitude: "2,238 m", distance: "12 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 4, title: "Trek to Tatopani (2,607m)", description: "Continue through Tamang villages to Tatopani (hot springs).", altitude: "2,607 m", distance: "10 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 5, title: "Trek to Thuman (2,330m)", description: "Trek through forest and open farmland to Thuman.", altitude: "2,330 m", distance: "9 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 6, title: "Trek to Timure (1,750m)", description: "Descend to the valley and cross back toward Syabrubesi.", altitude: "1,750 m", distance: "11 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 7, title: "Drive to Kathmandu", description: "Return drive to Kathmandu.", altitude: "1,400 m", meals: "Breakfast", accommodation: "Hotel" },
    { day: 8, title: "Departure", description: "Transfer to airport for onward flight.", altitude: "1,400 m", meals: "Breakfast", accommodation: "—" },
  ],
  includes: INC, excludes: EXC, departures: deps("$749 pp"),
  usefulInfo: [
    { title: "Year-Round Trekking", content: "The low altitude (max ~3,000m) makes the Tamang Heritage Trail accessible in all seasons, including winter." },
    { title: "Community Impact", content: "The trail was developed to route trekking income directly to Tamang villages. Lodges are locally owned and operated." },
    { title: "Difficulty", content: "Easy — suitable for most fitness levels. Daily stages are comfortable with moderate altitude gain." },
    { title: "Culture", content: "The Tamang people have their own language, music, dress and deeply Tibetan Buddhist traditions. Village visits include monastery prayers and cultural demonstrations." },
    { title: "Hot Springs", content: "Tatopani (literally 'hot water') has natural geothermal hot springs — a highlight of Day 4." },
  ],
  faqs: [
    { q: "Is this trek good for older trekkers?", a: "Yes — the low altitude, comfortable stages and community lodge hospitality make it one of Nepal's most welcoming treks for all ages." },
    { q: "Is it possible to visit in winter?", a: "Yes — December to February is cold but clear, and at under 3,000m the trail is snow-free." },
    { q: "What cultural experiences are on offer?", a: "Village monastery visits, traditional Tamang dance performances (arranged in advance), cheese and butter tea, hand-woven textiles and local farming — a genuine immersion." },
    { q: "Can I combine this with the Langtang Valley trek?", a: "Yes — Syabrubesi is the start for both. A combined trip of 12–14 days is possible." },
    { q: "Are the lodges comfortable?", a: "They are simple community lodges — clean, friendly and with good local food. Not luxury but very welcoming." },
  ],
  altitudeProfile: [
    { day: 1, label: "Kathmandu", altitude: 1400 }, { day: 2, label: "Syabrubesi", altitude: 1460 }, { day: 3, label: "Gatlang", altitude: 2238 }, { day: 4, label: "Tatopani", altitude: 2607 }, { day: 5, label: "Thuman", altitude: 2330 }, { day: 6, label: "Timure", altitude: 1750 }, { day: 7, label: "Kathmandu", altitude: 1400 },
  ],
  mapEmbedUrl: "https://maps.google.com/maps?q=Tamang+Heritage+Trail+Nepal&z=11&output=embed",
  price: "$749", breadcrumb: [...BC],
  relatedPackages: [
    { title: "Langtang Valley Trek", href: BASE + "langtang-valley-trek", duration: "8 Days", price: "$849", image: IMG("photo-1506905925346-21bda4d32df4", 400) },
    { title: "Helambu Circuit", href: BASE + "helambu-circuit", duration: "8 Days", price: "$749", image: IMG("photo-1464822759023-fed622ff2c3b", 400) },
    { title: "Gosainkund Trek", href: BASE + "gosainkund-trek", duration: "7 Days", price: "$699", image: IMG("photo-1544735716-392fe2489ffa", 400) },
  ],
};

export const LANGTANG_TREKS: TrekPackage[] = [langtangValley, gosainkund, helambu, langtangHelambuGosainkund, tamangHeritage];
export function getLangtangTrek(slug: string) { return LANGTANG_TREKS.find(t => t.slug === slug); }
