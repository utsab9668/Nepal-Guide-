import type { ClimbingDetailProps, Departure } from "@/components/shared/ClimbingDetailPage";
export interface PeakPackage extends ClimbingDetailProps { slug: string; }

const BC = [
  { label: "Home", href: "/" },
  { label: "Peak Climbing", href: "/peak-climbing" },
  { label: "Dhaulagiri Region", href: "/peak-climbing/dhaulagiri-region" },
];
const BASE = "/peak-climbing/dhaulagiri-region/";
const IMG = (id: string, w = 1200) => `https://images.unsplash.com/${id}?w=${w}&q=80&auto=format&fit=crop`;

const INC = [
  "Airport transfers in Kathmandu",
  "2 nights 3-star hotel in Kathmandu with breakfast",
  "All meals throughout the trek and climb",
  "Tea-house lodges on the approach and tented camps at base and high camps",
  "NMA climbing permit for Dhampus Peak",
  "Myagdi restricted area permit and Annapurna Conservation Area entry",
  "TIMS card",
  "English-speaking licensed trekking and climbing guide",
  "Experienced climbing Sherpa",
  "Porter service (12 kg allowance per trekker)",
  "All surface transport per itinerary",
  "Group climbing gear: fixed ropes, crampons, ice axe, harness, helmet, jumar",
  "Base camp equipment: kitchen, dining, toilet and mess tents",
  "First-aid medical kit, pulse oximeter and emergency oxygen",
  "Portable Gamow bag carried on the mountain",
  "Summit certificate and trekking map",
  "All government taxes, VAT and service charges",
];

const EXC = [
  "International airfare to and from Kathmandu",
  "Nepal entry visa fee (USD 30 for 15 days)",
  "Travel and high-altitude helicopter-rescue insurance (mandatory)",
  "Meals and accommodation in Kathmandu beyond those listed",
  "Personal climbing gear: down suit, mountaineering boots, sleeping bag rated −20°C (rentable in Kathmandu)",
  "Personal expenses — hot showers, Wi-Fi, battery charging, drinks",
  "Summit bonus and tips for guides, Sherpas and porters",
  "Emergency helicopter rescue or extra nights due to weather or illness",
  "Anything not listed in cost-includes",
];

function deps(price: string): Departure[] {
  const entries: [string, number, Departure["status"]][] = [
    ["March", 20, "Available"], ["April", 8, "Available"], ["April", 25, "Limited"],
    ["May", 10, "Available"], ["September", 20, "Available"], ["October", 8, "Available"],
    ["October", 25, "Limited"], ["November", 10, "Available"],
  ];
  return entries.map(([m, d, s]) => ({ date: `${m} ${d}, 2025`, status: s, price }));
}

/* ════════════════════════════════════════════════════════════
 * DHAMPUS PEAK — DHAULAGIRI REGION (6,012m)
 * ════════════════════════════════════════════════════════════
 *
 * GEOGRAPHICAL NOTE (important):
 * "Dhampus Peak" (6,012m) in the Myagdi district is a distinct peak in the
 * DHAULAGIRI range, approached via Beni and the Myagdi Khola valley. It is
 * geographically separate from "Thapa Peak" (also sometimes called Dhampus)
 * near Manang in the Annapurna area. This entry describes the Dhaulagiri-area
 * Dhampus Peak. The Manang/Annapurna Dhampus (also 6,012m) is listed under
 * the Manaslu/Annapurna region listing. Administrators should verify which
 * peak their clients wish to climb. Field marked hasUnverifiedData in DB.
 ════════════════════════════════════════════════════════════ */
export const dhampusPeakDhaulagiri: PeakPackage = {
  slug: "dhampus-peak-climbing",
  heroImage: IMG("photo-1500530855697-b586d89ba3ee", 1600),
  heroAlt: "Dhampus Peak (6,012m) in the Dhaulagiri region, Nepal",
  badge: "Dhaulagiri Gem",
  title: "Dhampus Peak Climbing (6,012m) — Dhaulagiri Region",
  tagline:
    "A remote and rewarding 6,000m peak in the Myagdi district above Beni — a genuine Dhaulagiri wilderness climb far from the main trekking highways.",
  overview:
    "Dhampus Peak (6,012m) in the Myagdi district of the Dhaulagiri range is one of Nepal's lesser-known trekking peaks, offering a genuine wilderness experience well away from the crowded Annapurna and Everest routes. The approach follows the Myagdi Khola valley from Beni through rhododendron and oak forest, traditional Magar villages, and open yak pastures before reaching the base camp beneath the peak's glaciated slopes. The summit delivers a sweeping panorama of Dhaulagiri I (8,167m) — the world's seventh highest mountain — Tukuche, Nilgiri and the entire Annapurna range to the east.\n\nNote: 'Dhampus Peak' is a name applied to more than one summit in Nepal. This itinerary describes the Dhaulagiri-region peak in Myagdi district. If you are looking for the Dhampus/Thapa Peak near Manang in the Annapurna Circuit area, please see our Manaslu–Annapurna region listings. We recommend confirming with our team which summit you intend to climb.",
  stats: [
    { icon: "clock", label: "Duration", value: "19 Days" },
    { icon: "mountain", label: "Max Altitude", value: "6,012 m" },
    { icon: "users", label: "Group Size", value: "2–10" },
    { icon: "difficulty", label: "Difficulty", value: "Moderate" },
    { icon: "start", label: "Starts From", value: "Kathmandu" },
  ],
  highlights: [
    "Summit Dhampus Peak (6,012m) in the remote Myagdi district of the Dhaulagiri range",
    "Close-up views of Dhaulagiri I (8,167m) — world's seventh highest mountain — from the summit",
    "Wild and uncrowded Myagdi Khola valley approach through Magar villages",
    "Moderate glacier and snow ascent — an accessible 6,000m peak",
    "Panorama of Dhaulagiri, Tukuche, Nilgiri and the Annapurna range",
    "Genuine wilderness trekking — very few other trekkers on this route",
  ],
  itinerary: [
    { day: 1, title: "Arrival in Kathmandu (1,400m)", description: "Airport pick-up and hotel transfer. Welcome dinner and expedition briefing.", altitude: "1,400 m", meals: "Dinner", accommodation: "Hotel" },
    { day: 2, title: "Drive Kathmandu–Beni (830m)", description: "7–8 hour drive via Pokhara to the Myagdi district town of Beni on the Myagdi Khola river — the starting point for the Dhaulagiri circuit.", altitude: "830 m", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 3, title: "Trek to Babiyachaur (1,220m)", description: "Begin the Myagdi Khola trail through subtropical vegetation and Magar villages.", altitude: "1,220 m", distance: "14 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 4, title: "Trek to Muri (1,860m)", description: "Continue up the valley through terraced farmland and forest.", altitude: "1,860 m", distance: "13 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 5, title: "Trek to Darbang (1,220m)", description: "Follow the river through the lower Myagdi gorge.", altitude: "1,220 m", distance: "10 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 6, title: "Trek to Maikot (2,110m)", description: "Climb out of the main valley toward the Dhaulagiri foothills.", altitude: "2,110 m", distance: "12 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 7, title: "Trek to Jyardan (2,520m)", description: "Continue through forest and open pasture toward the high valley.", altitude: "2,520 m", distance: "11 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 8, title: "Trek to Yak Kharka (3,700m)", description: "Climb steeply into the alpine zone to the high grazing pastures above the valley.", altitude: "3,700 m", distance: "10 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 9, title: "Acclimatisation at Yak Kharka", description: "Rest day with acclimatisation hike to above 4,000m. Views of Dhaulagiri and the surrounding peaks begin to open dramatically.", altitude: "3,700 m", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 10, title: "Trek to Dhampus Peak Base Camp (4,650m)", description: "Move to the base camp beneath the peak's glacier. Afternoon climbing skills briefing with the guide.", altitude: "4,650 m", distance: "7 km", meals: "B/L/D", accommodation: "Tented Camp" },
    { day: 11, title: "Acclimatisation at Base Camp", description: "Rest and explore above base camp. Climbing team fixes lower glacier ropes.", altitude: "4,650 m", meals: "B/L/D", accommodation: "Tented Camp" },
    { day: 12, title: "Move to High Camp (5,350m)", description: "Climb the glacier to a high camp with the summit dome above and Dhaulagiri filling the horizon.", altitude: "5,350 m", meals: "B/L/D", accommodation: "Tented Camp" },
    { day: 13, title: "Summit Dhampus Peak (6,012m) — descend to Base Camp", description: "Pre-dawn start along snow slopes to the summit. Full panorama of Dhaulagiri I, Tukuche, Nilgiri and the Annapurna range from the top. Descend to base camp.", altitude: "6,012 m", meals: "B/L/D", accommodation: "Tented Camp" },
    { day: 14, title: "Trek to Yak Kharka (3,700m)", description: "Return to the lower valley.", altitude: "3,700 m", distance: "7 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 15, title: "Trek to Maikot (2,110m)", description: "Long descent day back toward Beni.", altitude: "2,110 m", distance: "14 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 16, title: "Trek to Beni (830m)", description: "Complete the descent to Beni and celebrate the expedition's success.", altitude: "830 m", distance: "18 km", meals: "B/L/D", accommodation: "Tea-house Lodge" },
    { day: 17, title: "Drive to Pokhara (820m)", description: "Drive to Pokhara for a celebratory lakeside dinner.", altitude: "820 m", meals: "B/L/D", accommodation: "Hotel" },
    { day: 18, title: "Fly / drive to Kathmandu", description: "Return to Kathmandu.", altitude: "1,400 m", meals: "Breakfast", accommodation: "Hotel" },
    { day: 19, title: "Final departure", description: "Transfer to airport for onward flight. Trip concludes.", altitude: "1,400 m", meals: "Breakfast", accommodation: "—" },
  ],
  includes: INC,
  excludes: EXC,
  departures: deps("$2,299 pp"),
  usefulInfo: [
    {
      title: "Geographical Note — Important",
      content: "The name 'Dhampus Peak' refers to more than one summit in Nepal. This package describes the Dhaulagiri-region peak (6,012m) in Myagdi district, accessed from Beni. It is geographically and logistically entirely different from the 'Dhampus/Thapa Peak' near Manang on the Annapurna Circuit. Please confirm with our team which summit you intend to climb before booking.",
    },
    { title: "Best Season", content: "Spring (March–May) and autumn (October–November). The Myagdi approach is at lower altitude so spring offers warmer, more pleasant conditions. The summit glacier is most stable in these windows." },
    { title: "Difficulty", content: "Moderate — primarily snow slopes with no vertical sections. Good fitness and acclimatisation are the main requirements. We teach glacier skills at base camp." },
    { title: "Acclimatisation", content: "The gradual Myagdi valley approach plus a rest day at Yak Kharka (3,700m) and base camp provide natural acclimatisation. Blood oxygen monitored daily above 3,500m." },
    { title: "Permits", content: "NMA Dhampus Peak climbing permit, Myagdi restricted area permit and ACAP entry are all included and arranged by us." },
  ],
  faqs: [
    { q: "Is this the same Dhampus Peak as near Pokhara or the Annapurna Circuit?", a: "No. This is the Dhaulagiri-region Dhampus Peak (6,012m) in Myagdi district, accessed from Beni. 'Dhampus Peak' (also sometimes called Thapa Peak) near Manang is in the Annapurna area and accessed from the Annapurna Circuit. These are entirely different mountains with different approaches." },
    { q: "Is Dhampus Peak suitable for beginners?", a: "Yes — moderate snow slopes and a good acclimatisation profile make it one of the more accessible 6,000m peaks in the Dhaulagiri area. No prior climbing experience is required; we teach the skills at base camp." },
    { q: "How remote is the Myagdi valley approach?", a: "Quite remote — few other trekkers use this route, and facilities are basic. This is precisely the appeal: authentic, uncrowded Himalayan trekking in the shadow of the world's seventh-highest mountain." },
    { q: "What is the summit view like?", a: "Dhaulagiri I (8,167m) dominates the view to the north — one of the most dramatic Himalayan faces you can see from a trekking peak summit. The Annapurna range, Nilgiri, Tukuche and the Myagdi valley spread below." },
    { q: "Can I rent climbing gear in Pokhara?", a: "Yes — crampons, ice axes, harnesses, helmets and down gear are all available for rental in Pokhara. Tell us your sizes in advance and we arrange everything." },
  ],
  altitudeProfile: [
    { day: 1, label: "Kathmandu", altitude: 1400 },
    { day: 2, label: "Beni", altitude: 830 },
    { day: 3, label: "Babiyachaur", altitude: 1220 },
    { day: 6, label: "Maikot", altitude: 2110 },
    { day: 8, label: "Yak Kharka", altitude: 3700 },
    { day: 10, label: "Base Camp", altitude: 4650 },
    { day: 12, label: "High Camp", altitude: 5350 },
    { day: 13, label: "Summit", altitude: 6012 },
    { day: 14, label: "Yak Kharka", altitude: 3700 },
    { day: 16, label: "Beni", altitude: 830 },
    { day: 17, label: "Pokhara", altitude: 820 },
    { day: 18, label: "Kathmandu", altitude: 1400 },
  ],
  mapEmbedUrl: "https://maps.google.com/maps?q=Dhaulagiri+Region+Nepal+Myagdi&z=9&output=embed",
  price: "$2,299",
  breadcrumb: [...BC],
  relatedPackages: [
    { title: "Mardi Himal Peak Climbing", href: "/peak-climbing/annapurna-region/mardi-himal-peak-climbing", duration: "15 Days", price: "$1,799", image: IMG("photo-1565073182887-6bcefbe225b1", 400) },
    { title: "Tharpu Chuli (Tent Peak)", href: "/peak-climbing/annapurna-region/tharpu-chuli-peak-climbing", duration: "17 Days", price: "$1,999", image: IMG("photo-1529444433747-6e63fd64b7c5", 400) },
    { title: "Pisang Peak Climbing", href: "/peak-climbing/annapurna-region/pisang-peak-climbing", duration: "18 Days", price: "$2,199", image: IMG("photo-1506905925346-21bda4d32df4", 400) },
  ],
};

export const DHAULAGIRI_PEAKS: PeakPackage[] = [dhampusPeakDhaulagiri];
export function getDhaulagiriPeak(slug: string) { return DHAULAGIRI_PEAKS.find(p => p.slug === slug); }
