"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ClimbingInquiryForm from "@/components/climbing/ClimbingInquiryForm";
import {
  Mountain, Clock, Users, Calendar, Check, X, ChevronRight, ChevronDown,
  MapPin, Info, Star, Phone, ArrowRight, Compass, TrendingUp, Backpack,
  ShieldCheck, AlertTriangle,
} from "lucide-react";

/* ─── Types matching Prisma ClimbingPackage full include ─── */
export interface DbPackageData {
  id: string;
  title: string;
  slug: string;
  shortDescription?: string | null;
  overview?: string | null;
  heroImage?: string | null;
  badge?: string | null;
  duration: number;
  maxAltitude?: number | null;
  summitAltitude?: number | null;
  baseCampAltitude?: number | null;
  highCampAltitude?: number | null;
  difficulty: string;
  price?: string | null;
  groupSizeMin: number;
  groupSizeMax: number;
  startPoint?: string | null;
  endPoint?: string | null;
  bestSeason?: string | null;
  climbingGrade?: string | null;
  permitRequired?: string | null;
  highlights: string[];
  hasUnverifiedData?: boolean;
  verificationNotes?: string | null;
  region?: { name: string; slug: string } | null;
  images?: { url: string; alt?: string | null }[];
  itineraryDays?: {
    dayNumber: number; title: string; description: string;
    startPoint?: string | null; endPoint?: string | null;
    startAltitude?: number | null; endAltitude?: number | null;
    walkingHours?: string | null; distance?: string | null;
    meals?: string | null; accommodation?: string | null; notes?: string | null;
  }[];
  inclusions?: { item: string }[];
  exclusions?: { item: string }[];
  faqs?: { question: string; answer: string; sortOrder: number }[];
  equipment?: { item: string; category: string; provided: boolean; sortOrder: number }[];
  departures?: { date: string; status: string; price?: string | null; notes?: string | null }[];
}

/* ─── Altitude Chart ─────────────────────────────────────── */
function AltitudeChart({ days }: { days: DbPackageData["itineraryDays"] }) {
  if (!days?.length) return null;
  const pts = days.filter(d => d.endAltitude != null).map(d => ({ day: d.dayNumber, alt: d.endAltitude!, label: d.endPoint || `D${d.dayNumber}` }));
  if (pts.length < 2) return null;
  const max = Math.max(...pts.map(p => p.alt));
  const min = Math.min(...pts.map(p => p.alt));
  const range = max - min || 1;
  const W = 800; const H = 200; const PAD = 40;
  const xs = pts.map((_, i) => PAD + (i / (pts.length - 1)) * (W - PAD * 2));
  const ys = pts.map(p => H - PAD - ((p.alt - min) / range) * (H - PAD * 2));
  const pathD = xs.map((x, i) => `${i === 0 ? "M" : "L"} ${x} ${ys[i]}`).join(" ");
  const areaD = `${pathD} L ${xs[xs.length - 1]} ${H - PAD} L ${xs[0]} ${H - PAD} Z`;
  return (
    <div className="w-full overflow-x-auto">
      <svg viewBox={`0 0 ${W} ${H + 20}`} className="w-full min-w-[500px]">
        {[0,0.25,0.5,0.75,1].map(t => {
          const y = H - PAD - t * (H - PAD * 2);
          const alt = Math.round(min + t * range);
          return (
            <g key={t}>
              <line x1={PAD} y1={y} x2={W-PAD} y2={y} stroke="#e2e8e0" strokeWidth="1" strokeDasharray="4"/>
              <text x={PAD-5} y={y+4} textAnchor="end" fontSize="10" fill="#888">{alt>=1000?`${(alt/1000).toFixed(1)}k`:alt}m</text>
            </g>
          );
        })}
        <defs>
          <linearGradient id="dbAltGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#C69A55" stopOpacity="0.35"/>
            <stop offset="100%" stopColor="#C69A55" stopOpacity="0.03"/>
          </linearGradient>
        </defs>
        <path d={areaD} fill="url(#dbAltGrad)"/>
        <path d={pathD} fill="none" stroke="#C69A55" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round"/>
        {xs.map((x, i) => (
          <g key={i}>
            <circle cx={x} cy={ys[i]} r="4" fill="#C69A55" stroke="#fff" strokeWidth="2"/>
            {i % Math.ceil(pts.length / 10) === 0 && <text x={x} y={H+14} textAnchor="middle" fontSize="9" fill="#666">D{pts[i].day}</text>}
          </g>
        ))}
        {(() => {
          const maxIdx = pts.findIndex(p => p.alt === max);
          return <text x={xs[maxIdx]} y={ys[maxIdx]-10} textAnchor="middle" fontSize="10" fill="#173D32" fontWeight="600">{(max/1000).toFixed(2)}km</text>;
        })()}
      </svg>
    </div>
  );
}

function diffLabel(d: string) {
  return d === "VERY_CHALLENGING" ? "Very Challenging" : d.charAt(0) + d.slice(1).toLowerCase().replace(/_/g, " ");
}
function diffColor(d: string) {
  if (d === "EASY") return "bg-green-100 text-green-700";
  if (d === "MODERATE") return "bg-blue-100 text-blue-700";
  if (d === "CHALLENGING") return "bg-amber-100 text-amber-700";
  if (d === "VERY_CHALLENGING" || d === "EXTREME") return "bg-red-100 text-red-700";
  return "bg-gray-100 text-gray-600";
}

/* ─── Main Component ─────────────────────────────────────── */
export default function DbClimbingDetailPage({ pkg, regionSlug }: { pkg: DbPackageData; regionSlug?: string }) {
  const [activeTab, setActiveTab] = useState("itinerary");
  const [openDay, setOpenDay] = useState<number | null>(1);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const TABS = [
    { id: "itinerary", label: "Itinerary" },
    { id: "includes", label: "Cost Includes/Excludes" },
    { id: "equipment", label: "Equipment" },
    { id: "departures", label: "Fixed Departures" },
    { id: "faq", label: "FAQ" },
    { id: "enquire", label: "Enquire Now" },
  ];

  const heroImg = pkg.heroImage || "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=1600&q=80";

  const eqByCategory = pkg.equipment?.reduce((acc, e) => {
    if (!acc[e.category]) acc[e.category] = [];
    acc[e.category].push(e);
    return acc;
  }, {} as Record<string, typeof pkg.equipment>) ?? {};

  const breadcrumb = [
    { label: "Home", href: "/" },
    { label: "Peak Climbing", href: "/peak-climbing" },
    ...(pkg.region ? [{ label: pkg.region.name, href: `/peak-climbing/${pkg.region.slug}` }] : []),
  ];

  return (
    <div className="bg-cream min-h-screen">
      <Navbar />

      {/* ── Hero ─────────────────────────────────────────── */}
      <section className="relative h-[70vh] min-h-[500px] overflow-hidden mt-[88px]">
        <Image src={heroImg} alt={pkg.title} fill className="object-cover scale-105" priority sizes="100vw" unoptimized={!heroImg.includes("unsplash")} />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-dark/90 via-forest/40 to-transparent" />

        {/* Breadcrumb */}
        <nav className="absolute top-6 left-0 right-0 container-custom">
          <div className="flex items-center gap-1.5 text-xs text-white/70 flex-wrap">
            {breadcrumb.map((c, i) => (
              <span key={c.href} className="flex items-center gap-1.5">
                {i > 0 && <ChevronRight className="h-3 w-3" />}
                <Link href={c.href} className="hover:text-gold transition-colors">{c.label}</Link>
              </span>
            ))}
            <ChevronRight className="h-3 w-3" />
            <span className="text-gold">{pkg.title}</span>
          </div>
        </nav>

        <div className="absolute bottom-0 left-0 right-0 container-custom pb-10">
          {pkg.badge && <span className="inline-block bg-gold text-white text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-3">{pkg.badge}</span>}
          {pkg.hasUnverifiedData && (
            <div className="flex items-center gap-2 bg-amber-500/20 border border-amber-400/40 text-amber-200 text-xs px-3 py-1.5 rounded-full mb-3 w-fit">
              <AlertTriangle className="h-3.5 w-3.5" />
              Some details pending verification — contact us to confirm
            </div>
          )}
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-white mb-3 leading-tight max-w-3xl">{pkg.title}</h1>
          <p className="text-white/80 text-lg max-w-2xl mb-6">{pkg.shortDescription}</p>
          <div className="flex flex-wrap gap-4">
            <div className="flex items-center gap-2 bg-white/15 backdrop-blur-sm rounded-full px-4 py-2">
              <Clock className="h-4 w-4 text-gold" /><span className="text-white text-sm font-medium">{pkg.duration} Days</span>
            </div>
            {pkg.maxAltitude && (
              <div className="flex items-center gap-2 bg-white/15 backdrop-blur-sm rounded-full px-4 py-2">
                <Mountain className="h-4 w-4 text-gold" /><span className="text-white text-sm font-medium">{pkg.maxAltitude.toLocaleString()} m</span>
              </div>
            )}
            <div className={`flex items-center gap-2 backdrop-blur-sm rounded-full px-4 py-2 ${diffColor(pkg.difficulty)} bg-opacity-80`}>
              <Compass className="h-4 w-4" /><span className="text-sm font-medium">{diffLabel(pkg.difficulty)}</span>
            </div>
            {pkg.groupSizeMax && (
              <div className="flex items-center gap-2 bg-white/15 backdrop-blur-sm rounded-full px-4 py-2">
                <Users className="h-4 w-4 text-gold" /><span className="text-white text-sm font-medium">Max {pkg.groupSizeMax} pax</span>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ── Sticky tab + price bar ───────────────────────── */}
      <div className="sticky top-[88px] z-30 bg-white border-b border-sand/40 shadow-sm">
        <div className="container-custom py-3 flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-6 overflow-x-auto">
            {TABS.map(t => (
              <button key={t.id} onClick={() => setActiveTab(t.id)}
                className={`text-sm font-medium whitespace-nowrap pb-1 border-b-2 transition-colors ${activeTab === t.id ? "border-gold text-forest" : "border-transparent text-dark/50 hover:text-dark"}`}>
                {t.label}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-4 shrink-0">
            {pkg.price && <div className="text-right hidden sm:block"><p className="text-xs text-dark/40">From</p><p className="text-xl font-bold text-forest">{pkg.price}</p></div>}
            <button onClick={() => setActiveTab("enquire")} className="btn-gold text-sm py-2.5 px-5 whitespace-nowrap">Book Now</button>
          </div>
        </div>
      </div>

      {/* ── Main layout ──────────────────────────────────── */}
      <div className="container-custom py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* ── Left content ─── */}
          <div className="lg:col-span-2 space-y-10">

            {/* Overview */}
            {pkg.overview && (
              <div className="bg-white rounded-2xl p-7 border border-sand/30 shadow-sm">
                <h2 className="font-heading text-2xl font-bold text-forest mb-4">Overview</h2>
                <p className="text-dark/75 leading-relaxed text-[15px]">{pkg.overview}</p>
              </div>
            )}

            {/* Trip Facts */}
            <div className="bg-white rounded-2xl p-7 border border-sand/30 shadow-sm">
              <h2 className="font-heading text-2xl font-bold text-forest mb-5">Trip Facts</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {[
                  { label: "Duration", value: `${pkg.duration} Days` },
                  pkg.maxAltitude && { label: "Max Altitude", value: `${pkg.maxAltitude.toLocaleString()} m` },
                  pkg.summitAltitude && { label: "Summit Altitude", value: `${pkg.summitAltitude.toLocaleString()} m` },
                  pkg.baseCampAltitude && { label: "Base Camp", value: `${pkg.baseCampAltitude.toLocaleString()} m` },
                  pkg.highCampAltitude && { label: "High Camp", value: `${pkg.highCampAltitude.toLocaleString()} m` },
                  { label: "Difficulty", value: diffLabel(pkg.difficulty) },
                  pkg.bestSeason && { label: "Best Season", value: pkg.bestSeason },
                  pkg.startPoint && { label: "Start Point", value: pkg.startPoint },
                  pkg.endPoint && { label: "End Point", value: pkg.endPoint },
                  { label: "Group Size", value: `${pkg.groupSizeMin}–${pkg.groupSizeMax} pax` },
                  pkg.climbingGrade && { label: "Climbing Grade", value: pkg.climbingGrade },
                  pkg.permitRequired && { label: "Permit", value: pkg.permitRequired },
                ].filter(Boolean).map((f: any) => (
                  <div key={f.label} className="bg-cream rounded-xl p-3.5 border border-sand/30">
                    <p className="text-xs text-dark/40 mb-1">{f.label}</p>
                    <p className="font-semibold text-forest text-sm">{f.value}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Highlights */}
            {pkg.highlights.length > 0 && (
              <div className="bg-white rounded-2xl p-7 border border-sand/30 shadow-sm">
                <h2 className="font-heading text-2xl font-bold text-forest mb-5">Trip Highlights</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {pkg.highlights.map((h, i) => (
                    <div key={i} className="flex items-start gap-3 bg-cream rounded-xl p-3.5 border border-sand/30">
                      <div className="w-6 h-6 rounded-full bg-gold/20 flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="h-3.5 w-3.5 text-gold" />
                      </div>
                      <span className="text-sm text-dark/80 leading-relaxed">{h}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Altitude profile */}
            {pkg.itineraryDays && pkg.itineraryDays.some(d => d.endAltitude) && (
              <div className="bg-white rounded-2xl p-7 border border-sand/30 shadow-sm">
                <div className="flex items-center gap-2 mb-5">
                  <TrendingUp className="h-5 w-5 text-gold" />
                  <h2 className="font-heading text-2xl font-bold text-forest">Altitude Profile</h2>
                </div>
                <AltitudeChart days={pkg.itineraryDays} />
                {pkg.itineraryDays.length > 0 && (
                  <div className="flex justify-between text-xs text-dark/40 mt-2">
                    <span>Day 1</span>
                    <span>Day {pkg.itineraryDays[pkg.itineraryDays.length - 1].dayNumber}</span>
                  </div>
                )}
              </div>
            )}

            {/* Gallery */}
            {pkg.images && pkg.images.length > 1 && (
              <div className="bg-white rounded-2xl p-7 border border-sand/30 shadow-sm">
                <h2 className="font-heading text-2xl font-bold text-forest mb-5">Gallery</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {pkg.images.slice(0, 6).map((img, i) => (
                    <div key={i} className="relative aspect-square rounded-xl overflow-hidden">
                      <Image src={img.url} alt={img.alt || `${pkg.title} photo ${i + 1}`} fill className="object-cover hover:scale-105 transition-transform duration-500" sizes="300px" unoptimized />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ── Tab content ── */}
            <div id="tab-content">
              {/* ITINERARY */}
              {activeTab === "itinerary" && (
                <div className="bg-white rounded-2xl border border-sand/30 shadow-sm overflow-hidden">
                  <div className="px-7 py-5 border-b border-sand/20 bg-cream/60">
                    <h2 className="font-heading text-2xl font-bold text-forest">Detailed Itinerary</h2>
                    {pkg.itineraryDays?.length ? (
                      <p className="text-sm text-dark/50 mt-1">{pkg.itineraryDays.length} days · Click a day to expand</p>
                    ) : (
                      <p className="text-sm text-amber-600 mt-1">Itinerary coming soon — contact us for the full day-by-day plan.</p>
                    )}
                  </div>
                  <div className="divide-y divide-sand/20">
                    {(pkg.itineraryDays || []).map(day => (
                      <div key={day.dayNumber}>
                        <button className="w-full flex items-center gap-4 px-6 py-4 hover:bg-cream/50 transition-colors text-left"
                          onClick={() => setOpenDay(openDay === day.dayNumber ? null : day.dayNumber)}>
                          <div className="w-10 h-10 rounded-full bg-forest text-white flex items-center justify-center font-bold text-sm shrink-0">{day.dayNumber}</div>
                          <div className="flex-1 min-w-0">
                            <p className="font-semibold text-forest">{day.title}</p>
                            {(day.startPoint || day.endPoint) && (
                              <p className="text-xs text-dark/40 mt-0.5">
                                {day.startPoint}{day.startPoint && day.endPoint && " → "}{day.endPoint}
                                {day.endAltitude && ` · ${day.endAltitude.toLocaleString()}m`}
                              </p>
                            )}
                          </div>
                          <ChevronDown className={`h-4 w-4 text-dark/40 shrink-0 transition-transform ${openDay === day.dayNumber ? "rotate-180" : ""}`} />
                        </button>
                        {openDay === day.dayNumber && (
                          <div className="px-6 pb-5 pl-20 bg-cream/30">
                            <p className="text-sm text-dark/75 leading-relaxed mb-4">{day.description}</p>
                            <div className="flex flex-wrap gap-3 text-xs">
                              {day.walkingHours && <span className="flex items-center gap-1 bg-white px-3 py-1.5 rounded-full border border-sand/40 text-dark/60"><Clock className="h-3 w-3 text-gold" /> {day.walkingHours}</span>}
                              {day.distance && <span className="flex items-center gap-1 bg-white px-3 py-1.5 rounded-full border border-sand/40 text-dark/60"><Compass className="h-3 w-3 text-gold" /> {day.distance}</span>}
                              {day.meals && <span className="bg-white px-3 py-1.5 rounded-full border border-sand/40 text-dark/60">🍽 {day.meals}</span>}
                              {day.accommodation && <span className="bg-white px-3 py-1.5 rounded-full border border-sand/40 text-dark/60">🏨 {day.accommodation}</span>}
                            </div>
                            {day.notes && <p className="mt-3 text-xs text-dark/50 italic bg-amber-50 border border-amber-100 rounded-xl p-3">{day.notes}</p>}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* INCLUDES / EXCLUDES */}
              {activeTab === "includes" && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="bg-white rounded-2xl border border-sand/30 shadow-sm p-6">
                    <div className="flex items-center gap-2 mb-5">
                      <div className="w-7 h-7 rounded-full bg-green-100 flex items-center justify-center"><Check className="h-4 w-4 text-green-600" /></div>
                      <h3 className="font-heading text-lg font-bold text-forest">Cost Includes</h3>
                    </div>
                    <ul className="space-y-2.5">
                      {(pkg.inclusions || []).map((inc, i) => (
                        <li key={i} className="flex items-start gap-2.5 text-sm text-dark/75">
                          <Check className="h-4 w-4 text-green-500 shrink-0 mt-0.5" />{inc.item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="bg-white rounded-2xl border border-sand/30 shadow-sm p-6">
                    <div className="flex items-center gap-2 mb-5">
                      <div className="w-7 h-7 rounded-full bg-red-100 flex items-center justify-center"><X className="h-4 w-4 text-red-500" /></div>
                      <h3 className="font-heading text-lg font-bold text-forest">Cost Excludes</h3>
                    </div>
                    <ul className="space-y-2.5">
                      {(pkg.exclusions || []).map((exc, i) => (
                        <li key={i} className="flex items-start gap-2.5 text-sm text-dark/75">
                          <X className="h-4 w-4 text-red-400 shrink-0 mt-0.5" />{exc.item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {/* EQUIPMENT */}
              {activeTab === "equipment" && (
                <div className="space-y-6">
                  {Object.keys(eqByCategory).length === 0 ? (
                    <div className="bg-white rounded-2xl border border-sand/30 p-8 text-center text-dark/40">
                      Equipment list coming soon — contact us for details.
                    </div>
                  ) : Object.entries(eqByCategory).map(([cat, items]) => (
                    <div key={cat} className="bg-white rounded-2xl border border-sand/30 shadow-sm p-6">
                      <div className="flex items-center gap-2 mb-4">
                        <Backpack className="h-5 w-5 text-gold" />
                        <h3 className="font-heading text-lg font-semibold text-forest capitalize">{cat}</h3>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {items?.map((eq, i) => (
                          <div key={i} className="flex items-center gap-2 text-sm text-dark/75">
                            {eq.provided
                              ? <span className="text-xs bg-green-100 text-green-700 px-1.5 py-0.5 rounded font-medium">Provided</span>
                              : <span className="text-xs bg-cream text-dark/50 px-1.5 py-0.5 rounded font-medium">Personal</span>
                            }
                            {eq.item}
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* FIXED DEPARTURES */}
              {activeTab === "departures" && (
                <div className="bg-white rounded-2xl border border-sand/30 shadow-sm overflow-hidden">
                  <div className="px-7 py-5 border-b border-sand/20 bg-cream/60">
                    <h2 className="font-heading text-2xl font-bold text-forest">Fixed Departures 2025</h2>
                    <p className="text-sm text-dark/50 mt-1">Join a group or book a private departure</p>
                  </div>
                  {pkg.departures && pkg.departures.length > 0 ? (
                    <div className="divide-y divide-sand/20">
                      {pkg.departures.map((dep, i) => (
                        <div key={i} className="flex items-center justify-between px-7 py-4 hover:bg-cream/30 transition-colors">
                          <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-xl bg-forest/10 flex items-center justify-center"><Calendar className="h-5 w-5 text-forest" /></div>
                            <div>
                              <p className="font-semibold text-dark">{dep.date}</p>
                              <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${dep.status === "AVAILABLE" ? "bg-green-100 text-green-700" : dep.status === "LIMITED" ? "bg-amber-100 text-amber-700" : "bg-red-100 text-red-500"}`}>
                                {dep.status}
                              </span>
                            </div>
                          </div>
                          <div className="text-right">
                            {dep.price && <p className="font-bold text-forest">{dep.price}</p>}
                            <button onClick={() => setActiveTab("enquire")} className="text-xs text-gold hover:underline">Book →</button>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="p-10 text-center">
                      <p className="text-dark/50 mb-4">Contact us for available departure dates.</p>
                      <button onClick={() => setActiveTab("enquire")} className="btn-primary text-sm">Request a Date</button>
                    </div>
                  )}
                  <div className="px-7 py-4 bg-cream/40 border-t border-sand/20">
                    <p className="text-xs text-dark/50">💡 Private departures available on any date.</p>
                  </div>
                </div>
              )}

              {/* FAQ */}
              {activeTab === "faq" && (
                <div className="bg-white rounded-2xl border border-sand/30 shadow-sm overflow-hidden">
                  <div className="px-7 py-5 border-b border-sand/20 bg-cream/60">
                    <h2 className="font-heading text-2xl font-bold text-forest">Frequently Asked Questions</h2>
                  </div>
                  {pkg.faqs && pkg.faqs.length > 0 ? (
                    <div className="divide-y divide-sand/20">
                      {pkg.faqs.map((faq, i) => (
                        <div key={i}>
                          <button className="w-full flex items-start justify-between gap-4 px-7 py-5 hover:bg-cream/40 transition-colors text-left"
                            onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                            <span className="font-semibold text-forest text-sm leading-relaxed">{faq.question}</span>
                            <ChevronDown className={`h-4 w-4 text-dark/40 shrink-0 mt-0.5 transition-transform ${openFaq === i ? "rotate-180" : ""}`} />
                          </button>
                          {openFaq === i && (
                            <div className="px-7 pb-5">
                              <p className="text-sm text-dark/70 leading-relaxed bg-cream/50 rounded-xl p-4">{faq.answer}</p>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="p-8 text-center text-dark/40">No FAQs added yet.</div>
                  )}
                </div>
              )}

              {/* ENQUIRE */}
              {activeTab === "enquire" && (
                <div className="bg-white rounded-2xl border border-sand/30 shadow-sm p-7">
                  <h2 className="font-heading text-2xl font-bold text-forest mb-2">Send an Enquiry</h2>
                  <p className="text-sm text-dark/60 mb-6">Our team replies within 24 hours.</p>
                  <ClimbingInquiryForm packageId={pkg.id} packageTitle={pkg.title} sourcePage={`/peak-climbing/${pkg.slug}`} />
                </div>
              )}
            </div>
          </div>

          {/* ── Sidebar ──────────────────────────────────── */}
          <div className="lg:col-span-1">
            <div className="sticky top-36 space-y-5">
              <div className="bg-forest text-white rounded-2xl p-6 shadow-lg">
                <p className="text-white/60 text-sm mb-1">Starting from</p>
                <p className="font-heading text-3xl font-bold text-gold mb-1">{pkg.price || "Contact Us"}</p>
                <p className="text-white/50 text-xs mb-5">per person · all inclusive</p>
                <button onClick={() => setActiveTab("enquire")} className="btn-gold w-full text-center block py-3 mb-3">Book This Trip</button>
                <a href="tel:+9779851029613" className="flex items-center justify-center gap-2 text-sm text-white/70 hover:text-white transition-colors">
                  <Phone className="h-4 w-4" />+977 985 102 9613
                </a>
              </div>

              <div className="bg-white rounded-2xl border border-sand/30 p-5 shadow-sm space-y-3">
                <h3 className="font-semibold text-forest text-sm uppercase tracking-wider">Quick Facts</h3>
                {[
                  { label: "Duration", value: `${pkg.duration} Days` },
                  pkg.maxAltitude && { label: "Max Altitude", value: `${pkg.maxAltitude.toLocaleString()} m` },
                  { label: "Difficulty", value: diffLabel(pkg.difficulty) },
                  pkg.bestSeason && { label: "Best Season", value: pkg.bestSeason },
                  pkg.region && { label: "Region", value: pkg.region.name },
                ].filter(Boolean).map((f: any) => (
                  <div key={f.label} className="flex items-center justify-between text-sm border-b border-sand/20 pb-2.5 last:border-0 last:pb-0">
                    <span className="text-dark/50">{f.label}</span>
                    <span className="font-semibold text-forest">{f.value}</span>
                  </div>
                ))}
              </div>

              {pkg.hasUnverifiedData && (
                <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <ShieldCheck className="h-4 w-4 text-amber-600" />
                    <h4 className="font-semibold text-amber-800 text-sm">Verification Note</h4>
                  </div>
                  <p className="text-xs text-amber-700 leading-relaxed">{pkg.verificationNotes || "Some details are pending confirmation. Contact us for verified information."}</p>
                </div>
              )}

              <div className="bg-cream rounded-2xl border border-sand/30 p-5 text-center">
                <p className="text-sm font-semibold text-forest mb-1">Need help choosing?</p>
                <p className="text-xs text-dark/50 mb-4">Our experts are available 24/7.</p>
                <button onClick={() => setActiveTab("enquire")} className="btn-secondary text-sm py-2.5 w-full text-center block">Free Consultation</button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
