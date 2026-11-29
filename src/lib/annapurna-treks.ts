import type { ClimbingDetailProps, Departure } from "@/components/shared/ClimbingDetailPage";
export interface TrekPackage extends ClimbingDetailProps { slug: string; }

const BC = [{ label: "Home", href: "/" }, { label: "Trekking", href: "/trekking" }, { label: "Annapurna Region", href: "/trekking/annapurna-region" }];
const BASE = "/trekking/annapurna-region/";
const IMG = (id: string, w = 1200) => `https://images.unsplash.com/${id}?w=${w}&q=80&auto=format&fit=crop`;

const INC = ["Airport transfers", "2 nights 3-star hotel in Kathmandu with breakfast", "All meals throughout", "Tea-house lodges", "Licensed trekking guide", "Porter service", "ACAP permit and TIMS card", "All surface transport", "First-aid kit", "Trekking map", "All taxes"];
const EXC = ["International airfare", "Nepal visa", "Rescue insurance", "Personal expenses and tips", "Anything not in cost-includes"];
function deps(price: string): Departure[] {
  return ([["March",18,"Available"],["April",5,"Limited"],["April",22,"Available"],["May",8,"Available"],["September",18,"Available"],["October",5,"Available"],["October",22,"Limited"],["November",8,"Available"]] as [string,number,Departure["status"]][]).map(([m,d,s]) => ({ date: `${m} ${d}, 2025`, status: s, price }));
}

export const abcTrek: TrekPackage = {
  slug: "annapurna-base-camp",
  heroImage: IMG("photo-1565073182887-6bcefbe225b1", 1600), heroAlt: "Annapurna Base Camp trek Nepal",
  badge: "Most Popular", title: "Annapurna Base Camp Trek", tagline: "Into the Annapurna Sanctuary — a 13-day journey through Gurung villages, rhododendron forests and glaciers to a 4,130m amphitheatre ringed by 8,000m peaks.",
  overview: "The Annapurna Base Camp trek leads into the Annapurna Sanctuary, a dramatic glacial basin entirely encircled by ten peaks above 7,000m. Over 13 days you trek from Pokhara through the terraced farmland and rhododendron forests of the Gurung heartland, up the Modi Khola gorge to Machapuchare Base Camp and finally into the sanctuary at ABC (4,130m). The view from camp — Annapurna I (8,091m) soaring directly overhead — is one of the most dramatic in Himalayan trekking.",
  stats: [{ icon: "clock", label: "Duration", value: "13 Days" }, { icon: "mountain", label: "Max Altitude", value: "4,130 m" }, { icon: "users", label: "Group Size", value: "2–16" }, { icon: "difficulty", label: "Difficulty", value: "Moderate" }, { icon: "start", label: "Starts From", value: "Pokhara" }],
  highlights: ["Stand inside the Annapurna Sanctuary at 4,130m", "Annapurna I (8,091m) directly overhead at base camp", "Poon Hill sunrise — Dhaulagiri, Annapurna and Machapuchare panorama", "Traditional Gurung villages of Ghorepani and Chhomrong", "Natural hot springs at Jhinu Danda on the return"],
  itinerary: [
    { day: 1, title: "Arrival in Kathmandu", description: "Airport pick-up and hotel.", altitude: "1,400 m", meals: "Dinner", accommodation: "Hotel" },
    { day: 2, title: "Fly / drive to Pokhara (820m)", description: "30-min flight or 7-hour drive to Pokhara.", altitude: "820 m", meals: "B/L/D", accommodation: "Hotel" },
    { day: 3, title: "Drive to Nayapul, trek to Tikhedhunga (1,540m)", description: "Begin the Annapurna trail from Nayapul.", altitude: "1,540 m", distance: "9 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 4, title: "Trek to Ghorepani (2,850m)", description: "Climb through Ulleri and forest to Ghorepani.", altitude: "2,850 m", distance: "12 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 5, title: "Poon Hill sunrise, trek to Tadapani (2,520m)", description: "Poon Hill (3,210m) at dawn, then descend to Tadapani.", altitude: "2,520 m", distance: "13 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 6, title: "Trek to Chhomrong (2,170m)", description: "Cross to the Gurung village of Chhomrong.", altitude: "2,170 m", distance: "9 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 7, title: "Trek to Himalaya Hotel (2,920m)", description: "Enter the sanctuary gorge through bamboo and rhododendron.", altitude: "2,920 m", distance: "10 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 8, title: "Trek to Annapurna Base Camp (4,130m)", description: "Pass Machhapuchhre Base Camp and enter the sanctuary.", altitude: "4,130 m", distance: "11 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 9, title: "Explore ABC — descend to Bamboo (2,310m)", description: "Sunrise at ABC then descend the gorge.", altitude: "2,310 m", distance: "13 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 10, title: "Trek to Jhinu Danda (1,780m)", description: "Continue descent and enjoy the hot springs at Jhinu.", altitude: "1,780 m", distance: "10 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 11, title: "Trek to Nayapul, drive to Pokhara", description: "Complete the trek and return to Pokhara.", altitude: "820 m", distance: "9 km + drive", meals: "B/L/D", accommodation: "Hotel" },
    { day: 12, title: "Fly / drive to Kathmandu", description: "Return to Kathmandu.", altitude: "1,400 m", meals: "Breakfast", accommodation: "Hotel" },
    { day: 13, title: "Departure", description: "Transfer to airport.", altitude: "1,400 m", meals: "Breakfast", accommodation: "—" },
  ],
  includes: INC, excludes: EXC, departures: deps("$1,290 pp"),
  usefulInfo: [
    { title: "Best Season", content: "Spring and autumn. The sanctuary can receive heavy snowfall; conditions are most stable in these two windows." },
    { title: "Difficulty", content: "Moderate — no technical climbing, but the approach involves significant elevation gain and loss each day. Good fitness required." },
    { title: "Accommodation", content: "Good quality tea houses throughout with private rooms, western food options, charging facilities and hot showers (extra charge above Chhomrong)." },
    { title: "Permits", content: "ACAP entry and TIMS card are both included and arranged by us." },
    { title: "Poon Hill", content: "The pre-dawn Poon Hill climb is optional (we recommend it) — about 1–2 hours from Ghorepani for a sunrise panorama of Dhaulagiri and the full Annapurna range." },
  ],
  faqs: [
    { q: "How fit do I need to be?", a: "Comfortable with 5–7 hours of walking per day on hilly terrain. The steepest sections are the climb to Ghorepani and the final push to ABC." },
    { q: "Is altitude sickness a risk?", a: "ABC is at 4,130m — above the threshold where symptoms are possible. We ascend gradually and descend quickly; most trekkers have no serious issues." },
    { q: "Can I see Annapurna I from base camp?", a: "Yes — it towers directly above you at ABC, its south face rising over 4,000m in a single sweep." },
    { q: "Is Poon Hill included?", a: "Yes — the approach via Ghorepani includes a dawn Poon Hill climb on Day 5." },
    { q: "Can I add Tharpu Chuli?", a: "Yes — adding a Tharpu Chuli summit extends the trip to 17 days. See our Tharpu Chuli Peak Climbing package." },
  ],
  altitudeProfile: [
    { day: 1, label: "Kathmandu", altitude: 1400 }, { day: 2, label: "Pokhara", altitude: 820 }, { day: 4, label: "Ghorepani", altitude: 2850 }, { day: 5, label: "Poon Hill", altitude: 3210 }, { day: 6, label: "Chhomrong", altitude: 2170 }, { day: 7, label: "Himalaya", altitude: 2920 }, { day: 8, label: "ABC", altitude: 4130 }, { day: 9, label: "Bamboo", altitude: 2310 }, { day: 10, label: "Jhinu", altitude: 1780 }, { day: 11, label: "Pokhara", altitude: 820 }, { day: 12, label: "Kathmandu", altitude: 1400 },
  ],
  mapEmbedUrl: "https://maps.google.com/maps?q=Annapurna+Base+Camp+Nepal&z=11&output=embed",
  price: "$1,290", breadcrumb: [...BC],
  relatedPackages: [
    { title: "Annapurna Circuit", href: BASE + "annapurna-circuit", duration: "16 Days", price: "$1,490", image: IMG("photo-1544735716-392fe2489ffa", 400) },
    { title: "Poon Hill & Ghorepani", href: BASE + "poon-hill-ghorepani", duration: "5 Days", price: "$499", image: IMG("photo-1464822759023-fed622ff2c3b", 400) },
    { title: "Mardi Himal Trek", href: BASE + "mardi-himal-trek", duration: "8 Days", price: "$799", image: IMG("photo-1469854523086-cc02fe5d8800", 400) },
  ],
};

export const annapurnaCircuit: TrekPackage = {
  slug: "annapurna-circuit",
  heroImage: IMG("photo-1544735716-392fe2489ffa", 1600), heroAlt: "Annapurna Circuit trek Nepal",
  badge: "Classic Circuit", title: "Annapurna Circuit Trek", tagline: "One of the world's great long-distance treks — 16 days circumnavigating the entire Annapurna massif, crossing the Thorung La at 5,416m.",
  overview: "The Annapurna Circuit is a complete circumnavigation of the Annapurna massif, one of the classic long-distance treks on Earth. Over 16 days you pass from subtropical lowlands through temperate forests and alpine meadows, over the Thorung La pass (5,416m) and into the arid Mustang plateau. The cultural journey is equally remarkable — Hindu temples, Buddhist monasteries, Tibetan-influenced architecture and Gurung, Magar and Thakali villages line every stage.",
  stats: [{ icon: "clock", label: "Duration", value: "16 Days" }, { icon: "mountain", label: "Max Altitude", value: "5,416 m" }, { icon: "users", label: "Group Size", value: "2–14" }, { icon: "difficulty", label: "Difficulty", value: "Challenging" }, { icon: "start", label: "Starts From", value: "Kathmandu" }],
  highlights: ["Cross the Thorung La (5,416m) — the highest trekking pass in the Annapurna region", "Complete circumnavigation of the Annapurna massif", "Mustang plateau and the sacred town of Muktinath", "Diverse landscape: subtropical to arid high-altitude in one trek", "Classic Jomsom–Pokhara mountain flight to end the circuit"],
  itinerary: [
    { day: 1, title: "Arrival in Kathmandu", description: "Airport pick-up and hotel.", altitude: "1,400 m", meals: "Dinner", accommodation: "Hotel" },
    { day: 2, title: "Drive to Besisahar (760m)", description: "Drive to the circuit trailhead.", altitude: "760 m", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 3, title: "Drive to Chame (2,670m)", description: "Continue by jeep to Chame.", altitude: "2,670 m", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 4, title: "Trek to Pisang (3,300m)", description: "Trek through the Marshyangdi gorge.", altitude: "3,300 m", distance: "11 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 5, title: "Trek to Manang (3,519m)", description: "Arrive in Manang beneath Annapurna III.", altitude: "3,519 m", distance: "14 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 6, title: "Acclimatisation in Manang", description: "Rest day with hike to Ice Lake (4,600m).", altitude: "3,519 m", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 7, title: "Trek to Yak Kharka (4,018m)", description: "Climb toward the Thorung La.", altitude: "4,018 m", distance: "7 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 8, title: "Trek to Thorung Phedi / High Camp (4,450m)", description: "Final camp before the high pass.", altitude: "4,450 m", distance: "5 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 9, title: "Cross Thorung La (5,416m) to Muktinath (3,760m)", description: "Pre-dawn start to cross the Thorung La, the circuit's climax.", altitude: "5,416 m", distance: "17 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 10, title: "Trek to Jomsom (2,720m)", description: "Descend the Mustang valley to Jomsom.", altitude: "2,720 m", distance: "14 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 11, title: "Trek to Tatopani (1,190m)", description: "Long descent to the warm and lush lower Kali Gandaki valley.", altitude: "1,190 m", distance: "18 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 12, title: "Trek to Ghorepani (2,850m)", description: "Climb back up to Ghorepani through Sikha.", altitude: "2,850 m", distance: "16 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 13, title: "Poon Hill sunrise, trek to Nayapul", description: "Poon Hill dawn panorama then descend to Nayapul.", altitude: "820 m", distance: "14 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 14, title: "Drive to Pokhara", description: "Drive to Pokhara for a lakeside celebration.", altitude: "820 m", meals: "B/L/D", accommodation: "Hotel" },
    { day: 15, title: "Fly / drive to Kathmandu", description: "Return to Kathmandu.", altitude: "1,400 m", meals: "Breakfast", accommodation: "Hotel" },
    { day: 16, title: "Departure", description: "Transfer to airport.", altitude: "1,400 m", meals: "Breakfast", accommodation: "—" },
  ],
  includes: INC, excludes: EXC, departures: deps("$1,490 pp"),
  usefulInfo: [
    { title: "Best Season", content: "Spring and autumn. The Thorung La can be life-threatening in winter or monsoon — we confirm pass status before departure." },
    { title: "Fitness Required", content: "Very good fitness — this is 14 days of consecutive trekking with the Thorung La crossing as the climax." },
    { title: "The Thorung La", content: "The pass day is long (5–10 hours depending on starting point and pace). Start before dawn, descend quickly after the top." },
    { title: "Acclimatisation", content: "A rest day at Manang is built into the itinerary and is essential. We monitor blood oxygen from 3,500m." },
    { title: "Permits", content: "ACAP entry, restricted area permit for the Mustang section and TIMS are all included." },
  ],
  faqs: [
    { q: "Is the circuit walk one way?", a: "Yes — it is a true circuit, starting near Besisahar and ending near Nayapul/Pokhara, with no backtracking." },
    { q: "Can the Thorung La be closed?", a: "Yes — heavy snowfall can close it without warning. We always hold flexibility for a one-day weather delay at Thorung Phedi." },
    { q: "What is the hardest day?", a: "The Thorung La crossing (Day 9) — a long, cold day starting before 4am with 1,000m of ascent before you even begin the descent." },
    { q: "Can I add Pisang Peak?", a: "Yes — Pisang Peak sits directly above Day 4's trekking stage. We can extend the itinerary with a Pisang Peak climbing objective." },
    { q: "What is the Mustang plateau like?", a: "Arid, Tibetan-influenced landscape of eroded ochre cliffs and ancient villages — a complete contrast to the lush Annapurna side. Muktinath is a sacred pilgrimage site for both Hindus and Buddhists." },
  ],
  altitudeProfile: [
    { day: 1, label: "Kathmandu", altitude: 1400 }, { day: 4, label: "Pisang", altitude: 3300 }, { day: 5, label: "Manang", altitude: 3519 }, { day: 7, label: "Yak Kharka", altitude: 4018 }, { day: 9, label: "Thorung La", altitude: 5416 }, { day: 9, label: "Muktinath", altitude: 3760 }, { day: 10, label: "Jomsom", altitude: 2720 }, { day: 11, label: "Tatopani", altitude: 1190 }, { day: 12, label: "Ghorepani", altitude: 2850 }, { day: 14, label: "Pokhara", altitude: 820 }, { day: 15, label: "Kathmandu", altitude: 1400 },
  ],
  mapEmbedUrl: "https://maps.google.com/maps?q=Thorung+La+Annapurna+Circuit+Nepal&z=10&output=embed",
  price: "$1,490", breadcrumb: [...BC],
  relatedPackages: [
    { title: "Annapurna Base Camp", href: BASE + "annapurna-base-camp", duration: "13 Days", price: "$1,290", image: IMG("photo-1565073182887-6bcefbe225b1", 400) },
    { title: "Poon Hill & Ghorepani", href: BASE + "poon-hill-ghorepani", duration: "5 Days", price: "$499", image: IMG("photo-1464822759023-fed622ff2c3b", 400) },
    { title: "Mardi Himal Trek", href: BASE + "mardi-himal-trek", duration: "8 Days", price: "$799", image: IMG("photo-1469854523086-cc02fe5d8800", 400) },
  ],
};

export const poonHill: TrekPackage = {
  slug: "poon-hill-ghorepani",
  heroImage: IMG("photo-1464822759023-fed622ff2c3b", 1600), heroAlt: "Poon Hill sunrise, Annapurna Nepal",
  badge: "Best Short Trek", title: "Poon Hill & Ghorepani Trek", tagline: "Nepal's most accessible Himalayan sunrise — 5 days through rhododendron forests to Poon Hill's 3,210m panorama of Dhaulagiri, Annapurna and Machapuchare.",
  overview: "The Poon Hill trek is Nepal's most popular short Himalayan trek and for good reason: in just five days you climb from Pokhara through lush rhododendron forest to Ghorepani, wake before dawn and walk 45 minutes to Poon Hill (3,210m) for a sunrise that reveals the full Dhaulagiri–Annapurna panorama in vivid morning gold. Perfect for first-time Nepal trekkers, families, beginners and anyone with limited time who still wants a genuine Himalayan experience.",
  stats: [{ icon: "clock", label: "Duration", value: "5 Days" }, { icon: "mountain", label: "Max Altitude", value: "3,210 m" }, { icon: "users", label: "Group Size", value: "2–16" }, { icon: "difficulty", label: "Difficulty", value: "Easy–Moderate" }, { icon: "start", label: "Starts From", value: "Pokhara" }],
  highlights: ["Poon Hill sunrise — Dhaulagiri, Annapurna and Machapuchare panorama", "Rhododendron forests in full bloom (March–April)", "Ghorepani — a classic Sherpa village with mountain views", "Ideal for first-time Nepal trekkers and families", "Only 5 days — the most time-efficient Himalayan experience in Nepal"],
  itinerary: [
    { day: 1, title: "Fly / drive to Pokhara (820m)", description: "Flight or drive from Kathmandu to Pokhara.", altitude: "820 m", meals: "B/L/D", accommodation: "Hotel" },
    { day: 2, title: "Drive to Nayapul, trek to Tikhedhunga (1,540m)", description: "Begin the trail from Nayapul.", altitude: "1,540 m", distance: "9 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 3, title: "Trek to Ghorepani (2,850m)", description: "Climb through Ulleri and forest to Ghorepani.", altitude: "2,850 m", distance: "12 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 4, title: "Poon Hill sunrise, trek to Nayapul, drive to Pokhara", description: "Pre-dawn Poon Hill climb for sunrise. Descend via Tikhedhunga to Nayapul and drive to Pokhara.", altitude: "820 m", distance: "14 km + drive", meals: "B/L/D", accommodation: "Hotel" },
    { day: 5, title: "Fly / drive to Kathmandu — departure", description: "Return to Kathmandu or depart from Pokhara.", altitude: "1,400 m", meals: "Breakfast", accommodation: "—" },
  ],
  includes: INC, excludes: EXC, departures: deps("$499 pp"),
  usefulInfo: [
    { title: "Best Season", content: "Year-round, but best March–April (rhododendrons) and October–November (clearest skies). Avoid heavy monsoon weeks (July–August)." },
    { title: "Difficulty", content: "Easy–moderate. The steepest day is the climb to Ghorepani. No altitude acclimatisation required at 3,210m." },
    { title: "Accommodation", content: "Good quality tea houses throughout with private rooms, western and Nepali food, Wi-Fi and charging." },
    { title: "Poon Hill Timing", content: "Leave Ghorepani around 4:30–5am for sunrise (varies by season). The climb takes 45–60 minutes on a clear trail." },
    { title: "Extending the Trip", content: "Poon Hill is the classic start of the ABC trek. Adding the sanctuary stages extends to 13 days." },
  ],
  faqs: [
    { q: "Is this good for beginners?", a: "Yes — the most popular short trek in Nepal, suitable for all fitness levels. The steepest day is the climb to Ghorepani, well within most people's ability." },
    { q: "Can I see Everest from Poon Hill?", a: "No — Everest is blocked by nearer peaks. You see Dhaulagiri (8,167m), Annapurna I (8,091m), Annapurna South and Machapuchare (Fishtail) in a stunning panorama." },
    { q: "What if it is cloudy at Poon Hill?", a: "Clouds roll in by mid-morning, so the pre-dawn start is essential. Clear mornings are common in spring and autumn." },
    { q: "Is 5 days enough?", a: "For Poon Hill alone, yes — you see the sunrise and descend comfortably. If you want ABC, budget 13 days total." },
    { q: "Can I fly from Pokhara on Day 5?", a: "Yes — flights from Pokhara to Kathmandu depart through the morning. Time the descent and drive to reach Pokhara in time for an afternoon flight." },
  ],
  altitudeProfile: [
    { day: 1, label: "Pokhara", altitude: 820 }, { day: 2, label: "Tikhedhunga", altitude: 1540 }, { day: 3, label: "Ghorepani", altitude: 2850 }, { day: 4, label: "Poon Hill", altitude: 3210 }, { day: 4, label: "Pokhara", altitude: 820 }, { day: 5, label: "Kathmandu", altitude: 1400 },
  ],
  mapEmbedUrl: "https://maps.google.com/maps?q=Poon+Hill+Ghorepani+Nepal&z=12&output=embed",
  price: "$499", breadcrumb: [...BC],
  relatedPackages: [
    { title: "Annapurna Base Camp", href: BASE + "annapurna-base-camp", duration: "13 Days", price: "$1,290", image: IMG("photo-1565073182887-6bcefbe225b1", 400) },
    { title: "Mardi Himal Trek", href: BASE + "mardi-himal-trek", duration: "8 Days", price: "$799", image: IMG("photo-1469854523086-cc02fe5d8800", 400) },
    { title: "Khopra Ridge Trek", href: BASE + "khopra-ridge-trek", duration: "10 Days", price: "$899", image: IMG("photo-1575728252059-db39e3f98f27", 400) },
  ],
};

export const mardiHimalTrek: TrekPackage = {
  slug: "mardi-himal-trek",
  heroImage: IMG("photo-1469854523086-cc02fe5d8800", 1600), heroAlt: "Mardi Himal trek, Annapurna region Nepal",
  badge: "Off the Beaten Path", title: "Mardi Himal Trek", tagline: "A newly opened 8-day ridgeline trek with the most intimate Machapuchare views in Nepal — without the crowds.",
  overview: "The Mardi Himal trek follows a recently opened trail on the east ridge of Machapuchare, offering an intimate and uncrowded Himalayan experience. The route climbs from Kande through bamboo and rhododendron forest to Forest Camp, Low Camp and High Camp at 3,580m, where the Annapurna massif and Machapuchare fill the horizon. It is one of the most beautiful and least-crowded routes in the Annapurna region, ideal for trekkers who have already done Poon Hill or ABC and want something new.",
  stats: [{ icon: "clock", label: "Duration", value: "8 Days" }, { icon: "mountain", label: "Max Altitude", value: "4,500 m" }, { icon: "users", label: "Group Size", value: "2–14" }, { icon: "difficulty", label: "Difficulty", value: "Moderate" }, { icon: "start", label: "Starts From", value: "Pokhara" }],
  highlights: ["Intimate ridgeline views of Machapuchare — the Fishtail peak", "Far fewer trekkers than the main Annapurna trails", "Forest Camp, Low Camp, High Camp — a beautiful progression through alpine zones", "High Camp at 3,580m with 360° views of the Annapurna massif", "Optional upper viewpoint at 4,500m+"],
  itinerary: [
    { day: 1, title: "Arrival in Kathmandu", description: "Airport pick-up and hotel.", altitude: "1,400 m", meals: "Dinner", accommodation: "Hotel" },
    { day: 2, title: "Fly / drive to Pokhara (820m)", description: "Transfer to Pokhara.", altitude: "820 m", meals: "B/L/D", accommodation: "Hotel" },
    { day: 3, title: "Drive to Kande, trek to Forest Camp (2,520m)", description: "Begin the Mardi Himal trail through forest.", altitude: "2,520 m", distance: "5 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 4, title: "Trek to High Camp (3,580m)", description: "Climb via Low Camp to High Camp with panoramic views.", altitude: "3,580 m", distance: "10 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 5, title: "Hike to upper viewpoint (4,500m+) — return to High Camp", description: "Optional hike to the upper ridgeline for maximum Machapuchare views.", altitude: "4,500 m", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 6, title: "Descend to Siding Village (1,750m)", description: "Descend the ridge through Siding village.", altitude: "1,750 m", distance: "14 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 7, title: "Drive to Pokhara", description: "Drive back to Pokhara.", altitude: "820 m", meals: "B/L/D", accommodation: "Hotel" },
    { day: 8, title: "Fly / drive to Kathmandu — departure", description: "Return to Kathmandu.", altitude: "1,400 m", meals: "Breakfast", accommodation: "—" },
  ],
  includes: INC, excludes: EXC, departures: deps("$799 pp"),
  usefulInfo: [
    { title: "Best Season", content: "Spring (March–May) is the best season — rhododendrons in bloom and stable weather. Autumn (October–November) is also excellent." },
    { title: "Difficulty", content: "Moderate — the trail is steeper than Poon Hill but lower than ABC. Good fitness is needed for the ridge climb." },
    { title: "Crowds", content: "Far less crowded than the main Annapurna trails — a significantly quieter and more intimate experience." },
    { title: "Accommodation", content: "Tea houses at Forest, Low and High Camp are basic but comfortable with good food and mountain views." },
    { title: "Combining with ABC", content: "The Mardi Himal trail ends near the ABC approach trail, so the two can be combined in a 15-day trip." },
  ],
  faqs: [
    { q: "Is Mardi Himal different from the peak climb?", a: "Yes — the trek reaches High Camp (3,580m) with a viewpoint hike to 4,500m. The peak climbing expedition goes to the 5,587m summit — a separate, more technical undertaking." },
    { q: "Can I see the Annapurna Sanctuary from the ridge?", a: "Yes — from High Camp you have a direct view into the sanctuary bowl, with Machapuchare appearing almost vertical above you." },
    { q: "Is the descent via Siding different from the ascent?", a: "Yes — the ascent goes via Kande and the main ridgeline; the descent loops via Siding village and Lwang Ghalel for a circuit route." },
    { q: "Is this good for a second Nepal trek?", a: "It is ideal — if you've done Poon Hill and want something quieter and more intimate, Mardi Himal is the natural next step." },
    { q: "What is the accommodation like?", a: "Tea houses with basic twin rooms, good food (Nepali dal bhat and western options), charging facilities and mountain views — clean and welcoming." },
  ],
  altitudeProfile: [
    { day: 1, label: "Kathmandu", altitude: 1400 }, { day: 2, label: "Pokhara", altitude: 820 }, { day: 3, label: "Forest Camp", altitude: 2520 }, { day: 4, label: "High Camp", altitude: 3580 }, { day: 5, label: "Upper View", altitude: 4500 }, { day: 6, label: "Siding", altitude: 1750 }, { day: 7, label: "Pokhara", altitude: 820 }, { day: 8, label: "Kathmandu", altitude: 1400 },
  ],
  mapEmbedUrl: "https://maps.google.com/maps?q=Mardi+Himal+Trek+Nepal&z=12&output=embed",
  price: "$799", breadcrumb: [...BC],
  relatedPackages: [
    { title: "Annapurna Base Camp", href: BASE + "annapurna-base-camp", duration: "13 Days", price: "$1,290", image: IMG("photo-1565073182887-6bcefbe225b1", 400) },
    { title: "Poon Hill & Ghorepani", href: BASE + "poon-hill-ghorepani", duration: "5 Days", price: "$499", image: IMG("photo-1464822759023-fed622ff2c3b", 400) },
    { title: "Khopra Ridge Trek", href: BASE + "khopra-ridge-trek", duration: "10 Days", price: "$899", image: IMG("photo-1575728252059-db39e3f98f27", 400) },
  ],
};

export const khopraRidge: TrekPackage = {
  slug: "khopra-ridge-trek",
  heroImage: IMG("photo-1575728252059-db39e3f98f27", 1600), heroAlt: "Khopra Ridge, Annapurna region Nepal",
  title: "Khopra Ridge Trek", tagline: "A quiet 10-day high ridge south of the Sanctuary — Khayer Lake (4,870m), solitude and sweeping Dhaulagiri and Annapurna views.",
  overview: "The Khopra Ridge trek explores a less-visited high ridge south of the Annapurna Sanctuary, reaching the sacred Khayer Lake at 4,870m — a high glacial lake of deep significance to local communities. The route branches off the classic Poon Hill trail at Tadapani and climbs the Khopra Ridge, offering outstanding solitude and views of Dhaulagiri and the Annapurna range. It is a beautiful alternative or add-on to the standard circuits, with a community lodge at Khopra Danda (3,660m) operated by the local village.",
  stats: [{ icon: "clock", label: "Duration", value: "10 Days" }, { icon: "mountain", label: "Max Altitude", value: "4,870 m" }, { icon: "users", label: "Group Size", value: "2–14" }, { icon: "difficulty", label: "Difficulty", value: "Moderate" }, { icon: "start", label: "Starts From", value: "Pokhara" }],
  highlights: ["Khayer Lake (4,870m) — a sacred glacial lake rarely visited by trekkers", "Khopra Ridge community lodge at 3,660m with spectacular views", "Far fewer trekkers than Poon Hill or ABC", "Panoramic views of Dhaulagiri and the full Annapurna range", "Community-managed trek with proceeds benefiting local villages"],
  itinerary: [
    { day: 1, title: "Arrival in Kathmandu", description: "Airport pick-up and hotel.", altitude: "1,400 m", meals: "Dinner", accommodation: "Hotel" },
    { day: 2, title: "Fly / drive to Pokhara", description: "Transfer to Pokhara.", altitude: "820 m", meals: "B/L/D", accommodation: "Hotel" },
    { day: 3, title: "Drive to Nayapul, trek to Tikhedhunga (1,540m)", description: "Begin the Annapurna trail.", altitude: "1,540 m", distance: "9 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 4, title: "Trek to Ghorepani (2,850m)", description: "Climb to Ghorepani through forest.", altitude: "2,850 m", distance: "12 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 5, title: "Poon Hill sunrise, trek to Tadapani (2,520m)", description: "Poon Hill dawn then descend to Tadapani.", altitude: "2,520 m", distance: "13 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 6, title: "Trek to Bayali (3,000m)", description: "Branch onto the Khopra Ridge trail.", altitude: "3,000 m", distance: "10 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 7, title: "Trek to Khopra Danda (3,660m)", description: "Arrive at the community lodge with panoramic views.", altitude: "3,660 m", distance: "8 km", meals: "B/L/D", accommodation: "Community Lodge" },
    { day: 8, title: "Hike to Khayer Lake (4,870m) — return to Khopra Danda", description: "Long day hike to the sacred glacial lake.", altitude: "4,870 m", distance: "12 km", meals: "B/L/D", accommodation: "Community Lodge" },
    { day: 9, title: "Descend to Nayapul, drive to Pokhara", description: "Complete the descent and drive to Pokhara.", altitude: "820 m", distance: "16 km + drive", meals: "B/L/D", accommodation: "Hotel" },
    { day: 10, title: "Fly / drive to Kathmandu — departure", description: "Return to Kathmandu.", altitude: "1,400 m", meals: "Breakfast", accommodation: "—" },
  ],
  includes: INC, excludes: EXC, departures: deps("$899 pp"),
  usefulInfo: [
    { title: "Best Season", content: "Spring and autumn. Khayer Lake is frozen in winter." },
    { title: "Community Lodge", content: "The Khopra Danda community lodge is well maintained and profits go directly to local villages. Booking in advance is recommended in peak season." },
    { title: "Difficulty", content: "Moderate — similar in elevation to Poon Hill and the lower ABC stages. The Khayer Lake day is a long, steep hike." },
    { title: "Crowds", content: "Very few trekkers compared to the main Annapurna trails — genuine solitude above Tadapani." },
    { title: "Permits", content: "ACAP entry and TIMS card are included." },
  ],
  faqs: [
    { q: "Is Khopra Ridge on the main trekking map?", a: "It is a relatively new community trail that is not on all maps. Our guides are fully familiar with the route." },
    { q: "What is Khayer Lake?", a: "A high sacred glacial lake at 4,870m — deeply significant to the local Magar community as a religious site. Very few trekkers reach it." },
    { q: "Can I combine this with Poon Hill?", a: "Yes — the trail branches off the Poon Hill route at Tadapani. This itinerary includes Poon Hill on Day 5 before the Khopra detour." },
    { q: "How does it compare to Mardi Himal?", a: "Both are quieter alternatives to the main Annapurna trails. Mardi Himal is higher (4,500m+) and faces Machapuchare; Khopra faces Dhaulagiri and is more of a cultural and community experience." },
    { q: "What is the community lodge like?", a: "Clean, welcoming and excellent value — good food, great views from the terrace and profits supporting the local village health and education projects." },
  ],
  altitudeProfile: [
    { day: 1, label: "Kathmandu", altitude: 1400 }, { day: 2, label: "Pokhara", altitude: 820 }, { day: 4, label: "Ghorepani", altitude: 2850 }, { day: 5, label: "Poon Hill", altitude: 3210 }, { day: 7, label: "Khopra", altitude: 3660 }, { day: 8, label: "Khayer Lake", altitude: 4870 }, { day: 9, label: "Pokhara", altitude: 820 }, { day: 10, label: "Kathmandu", altitude: 1400 },
  ],
  mapEmbedUrl: "https://maps.google.com/maps?q=Khopra+Ridge+Annapurna+Nepal&z=12&output=embed",
  price: "$899", breadcrumb: [...BC],
  relatedPackages: [
    { title: "Poon Hill & Ghorepani", href: BASE + "poon-hill-ghorepani", duration: "5 Days", price: "$499", image: IMG("photo-1464822759023-fed622ff2c3b", 400) },
    { title: "Mardi Himal Trek", href: BASE + "mardi-himal-trek", duration: "8 Days", price: "$799", image: IMG("photo-1469854523086-cc02fe5d8800", 400) },
    { title: "Annapurna Base Camp", href: BASE + "annapurna-base-camp", duration: "13 Days", price: "$1,290", image: IMG("photo-1565073182887-6bcefbe225b1", 400) },
  ],
};

export const mohareDanda: TrekPackage = {
  slug: "mohare-danda-trek",
  heroImage: IMG("photo-1529444433747-6e63fd64b7c5", 1600), heroAlt: "Mohare Danda community trek, Annapurna Nepal",
  badge: "Community Trek", title: "Mohare Danda Trek", tagline: "A sustainable community-run ridge walk combining Poon Hill views with the Mohare Danda community lodge — 8 days, extraordinary views, real local impact.",
  overview: "Mohare Danda is one of Nepal's most thoughtfully designed community treks, extending the classic Poon Hill route south along a high ridge to the Mohare Danda community lodge at 3,300m. The lodge is entirely owned and managed by the local community, with all proceeds directly funding local schools, health posts and conservation. The trek delivers comparable views to Poon Hill — Dhaulagiri, Annapurna and Machapuchare — with far fewer crowds and a genuine cultural immersion in the village life of the lower Annapurna foothills.",
  stats: [{ icon: "clock", label: "Duration", value: "8 Days" }, { icon: "mountain", label: "Max Altitude", value: "3,300 m" }, { icon: "users", label: "Group Size", value: "2–14" }, { icon: "difficulty", label: "Difficulty", value: "Easy–Moderate" }, { icon: "start", label: "Starts From", value: "Pokhara" }],
  highlights: ["Mohare Danda community lodge — 100% profits to local villages", "Views of Dhaulagiri, Annapurna and Machapuchare from 3,300m", "Far fewer trekkers than the main Annapurna trails", "Classic Poon Hill sunrise included", "One of Nepal's most sustainable trekking routes"],
  itinerary: [
    { day: 1, title: "Arrival in Kathmandu", description: "Airport pick-up and hotel.", altitude: "1,400 m", meals: "Dinner", accommodation: "Hotel" },
    { day: 2, title: "Fly / drive to Pokhara", description: "Transfer to Pokhara.", altitude: "820 m", meals: "B/L/D", accommodation: "Hotel" },
    { day: 3, title: "Drive to Nayapul, trek to Tikhedhunga (1,540m)", description: "Begin the Annapurna trail.", altitude: "1,540 m", distance: "9 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 4, title: "Trek to Ghorepani (2,850m)", description: "Climb through forest to Ghorepani.", altitude: "2,850 m", distance: "12 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 5, title: "Poon Hill sunrise, trek to Mohare Danda (3,300m)", description: "Pre-dawn Poon Hill panorama, then traverse south to the Mohare Danda ridge.", altitude: "3,300 m", distance: "12 km", meals: "B/L/D", accommodation: "Community Lodge" },
    { day: 6, title: "Explore Mohare Danda — descend to Nayapul", description: "Morning view from the ridge, then long descent to Nayapul.", altitude: "820 m", distance: "16 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 7, title: "Drive to Pokhara", description: "Drive back to Pokhara.", altitude: "820 m", meals: "B/L/D", accommodation: "Hotel" },
    { day: 8, title: "Fly / drive to Kathmandu — departure", description: "Return to Kathmandu.", altitude: "1,400 m", meals: "Breakfast", accommodation: "—" },
  ],
  includes: INC, excludes: EXC, departures: deps("$749 pp"),
  usefulInfo: [
    { title: "Best Season", content: "Year-round with best conditions in spring and autumn. The lodge is open all seasons." },
    { title: "Community Impact", content: "Staying at Mohare Danda community lodge directly funds local schools, health posts and forest conservation — your trek fees make a tangible difference." },
    { title: "Difficulty", content: "Easy–moderate. Very similar to Poon Hill; the Mohare Danda extension adds a ridge traverse and longer descent." },
    { title: "Accommodation", content: "Tea houses to Ghorepani and the community lodge at Mohare Danda — excellent views and very good local food." },
    { title: "Poon Hill Included", content: "The pre-dawn Poon Hill climb is included on Day 5 before the ridge traverse." },
  ],
  faqs: [
    { q: "Is this the same as a standard Poon Hill trek?", a: "It starts and finishes the same but the Mohare Danda extension adds a full extra day on a quieter ridge with community lodge accommodation." },
    { q: "How many people stay at Mohare Danda lodge?", a: "The lodge is small and rarely crowded — typically 10–20 trekkers at peak season. Book in advance for popular dates." },
    { q: "What is the view from Mohare Danda?", a: "Similar to Poon Hill — Dhaulagiri, Annapurna South, Hiunchuli and Machapuchare — but from a slightly different angle with more of the lower range visible." },
    { q: "Can I add ABC to this trip?", a: "The route back through Nayapul connects to the ABC trail. Extending to ABC adds 8 more days." },
    { q: "Is the community lodge comfortable?", a: "Yes — clean rooms, good Nepali and western food, solar power, and a friendly community welcome." },
  ],
  altitudeProfile: [
    { day: 1, label: "Kathmandu", altitude: 1400 }, { day: 2, label: "Pokhara", altitude: 820 }, { day: 4, label: "Ghorepani", altitude: 2850 }, { day: 5, label: "Poon Hill", altitude: 3210 }, { day: 5, label: "Mohare Danda", altitude: 3300 }, { day: 6, label: "Nayapul", altitude: 1070 }, { day: 7, label: "Pokhara", altitude: 820 }, { day: 8, label: "Kathmandu", altitude: 1400 },
  ],
  mapEmbedUrl: "https://maps.google.com/maps?q=Mohare+Danda+Annapurna+Nepal&z=12&output=embed",
  price: "$749", breadcrumb: [...BC],
  relatedPackages: [
    { title: "Poon Hill & Ghorepani", href: BASE + "poon-hill-ghorepani", duration: "5 Days", price: "$499", image: IMG("photo-1464822759023-fed622ff2c3b", 400) },
    { title: "Khopra Ridge Trek", href: BASE + "khopra-ridge-trek", duration: "10 Days", price: "$899", image: IMG("photo-1575728252059-db39e3f98f27", 400) },
    { title: "Annapurna Base Camp", href: BASE + "annapurna-base-camp", duration: "13 Days", price: "$1,290", image: IMG("photo-1565073182887-6bcefbe225b1", 400) },
  ],
};

export const ANNAPURNA_TREKS: TrekPackage[] = [abcTrek, annapurnaCircuit, poonHill, mardiHimalTrek, khopraRidge, mohareDanda];
export function getAnnapurnaTrek(slug: string) { return ANNAPURNA_TREKS.find(t => t.slug === slug); }
