"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Mountain, Clock, Users, Calendar, Check, X,
  ChevronRight, ChevronDown, MapPin, Info,
  Star, Phone, ArrowRight, Compass, TrendingUp,
} from "lucide-react";

/* ─── Types ─────────────────────────────────────────── */
export interface ItineraryDay {
  day: number;
  title: string;
  description: string;
  altitude?: string;
  distance?: string;
  walkingHours?: string;
  meals?: string;
  accommodation?: string;
  routeDetails?: { label: string; value: string }[];
  image?: string;
  imageAlt?: string;
  video?: string;
  videoPoster?: string;
  notes?: string;
}

export interface Departure {
  date: string;
  status: "Available" | "Limited" | "Full";
  price: string;
}

export interface FAQ {
  q: string;
  a: string;
}

export interface AltitudePoint {
  day: number;
  label: string;
  altitude: number; // metres
}

export interface ClimbingDetailProps {
  heroImage: string;
  heroAlt: string;
  badge?: string;
  title: string;
  tagline: string;
  overview: string;
  stats: { icon: "clock" | "mountain" | "users" | "difficulty" | "start"; label: string; value: string }[];
  highlights: string[];
  itinerary: ItineraryDay[];
  includes: string[];
  excludes: string[];
  departures?: Departure[];
  usefulInfo?: { title: string; content: string }[];
  faqs?: FAQ[];
  altitudeProfile?: AltitudePoint[];
  mapEmbedUrl?: string;
  price: string;
  breadcrumb?: { label: string; href: string }[];
  relatedPackages?: { title: string; href: string; duration: string; price: string; image: string }[];
}

const ICON_MAP = {
  clock: Clock, mountain: Mountain, users: Users,
  difficulty: Compass, start: MapPin,
};

/* ─── Altitude Chart ─────────────────────────────────── */
function AltitudeChart({ points }: { points: AltitudePoint[] }) {
  if (!points.length) return null;
  const max = Math.max(...points.map((p) => p.altitude));
  const min = Math.min(...points.map((p) => p.altitude));
  const range = max - min || 1;
  const W = 800; const H = 200; const PAD = 40;
  const xs = points.map((_, i) => PAD + (i / (points.length - 1)) * (W - PAD * 2));
  const ys = points.map((p) => H - PAD - ((p.altitude - min) / range) * (H - PAD * 2));

  const pathD = xs.map((x, i) => `${i === 0 ? "M" : "L"} ${x} ${ys[i]}`).join(" ");
  const areaD = `${pathD} L ${xs[xs.length - 1]} ${H - PAD} L ${xs[0]} ${H - PAD} Z`;

  return (
    <div className="w-full overflow-x-auto">
      <svg viewBox={`0 0 ${W} ${H + 20}`} className="w-full min-w-[500px]">
        {/* Grid lines */}
        {[0, 0.25, 0.5, 0.75, 1].map((t) => {
          const y = H - PAD - t * (H - PAD * 2);
          const alt = Math.round(min + t * range);
          return (
            <g key={t}>
              <line x1={PAD} y1={y} x2={W - PAD} y2={y} stroke="#e2e8e0" strokeWidth="1" strokeDasharray="4"/>
              <text x={PAD - 5} y={y + 4} textAnchor="end" fontSize="10" fill="#888">{alt >= 1000 ? `${(alt/1000).toFixed(1)}k` : alt}m</text>
            </g>
          );
        })}
        {/* Area fill */}
        <defs>
          <linearGradient id="altGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#C69A55" stopOpacity="0.35"/>
            <stop offset="100%" stopColor="#C69A55" stopOpacity="0.03"/>
          </linearGradient>
        </defs>
        <path d={areaD} fill="url(#altGrad)"/>
        {/* Line */}
        <path d={pathD} fill="none" stroke="#C69A55" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round"/>
        {/* Points */}
        {xs.map((x, i) => (
          <g key={i}>
            <circle cx={x} cy={ys[i]} r="4" fill="#C69A55" stroke="#fff" strokeWidth="2"/>
            {i % Math.ceil(points.length / 10) === 0 && (
              <text x={x} y={H + 14} textAnchor="middle" fontSize="9" fill="#666">
                D{points[i].day}
              </text>
            )}
          </g>
        ))}
        {/* Summit point label */}
        {(() => {
          const maxIdx = points.findIndex((p) => p.altitude === max);
          return (
            <g>
              <text x={xs[maxIdx]} y={ys[maxIdx] - 10} textAnchor="middle" fontSize="10" fill="#173D32" fontWeight="600">
                {(max / 1000).toFixed(2)}km
              </text>
            </g>
          );
        })()}
      </svg>
    </div>
  );
}

/* ─── Main Component ─────────────────────────────────── */
export default function ClimbingDetailPage(props: ClimbingDetailProps) {
  const {
    heroImage, heroAlt, badge, title, tagline, overview,
    stats, highlights, itinerary, includes, excludes,
    departures, usefulInfo, faqs, altitudeProfile,
    mapEmbedUrl, price, breadcrumb, relatedPackages,
  } = props;

  const [activeTab, setActiveTab] = useState("itinerary");
  const [openDay, setOpenDay] = useState<number | null>(1);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const TABS = [
    { id: "itinerary", label: "Itinerary" },
    { id: "includes", label: "Cost Includes/Excludes" },
    { id: "departures", label: "Fixed Departures" },
    { id: "useful", label: "Useful Info" },
    { id: "faq", label: "FAQ" },
  ];

  return (
    <div className="bg-cream min-h-screen">
      {/* ── Hero ─────────────────────────────────────────── */}
      <section className="relative h-[70vh] min-h-[500px] overflow-hidden mt-[88px]">
        <Image src={heroImage} alt={heroAlt} fill className="object-cover scale-105" priority sizes="100vw"/>
        <div className="absolute inset-0 bg-gradient-to-t from-forest-dark/90 via-forest/40 to-transparent"/>

        {/* Breadcrumb */}
        {breadcrumb && (
          <nav className="absolute top-6 left-0 right-0 container-custom">
            <div className="flex items-center gap-1.5 text-xs text-white/70 flex-wrap">
              {breadcrumb.map((c, i) => (
                <span key={c.href} className="flex items-center gap-1.5">
                  {i > 0 && <ChevronRight className="h-3 w-3"/>}
                  <Link href={c.href} className="hover:text-gold transition-colors">{c.label}</Link>
                </span>
              ))}
              <ChevronRight className="h-3 w-3"/>
              <span className="text-gold">{title}</span>
            </div>
          </nav>
        )}

        <div className="absolute bottom-0 left-0 right-0 container-custom pb-10">
          {badge && (
            <span className="inline-block bg-gold text-white text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-3">
              {badge}
            </span>
          )}
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-white mb-3 leading-tight max-w-3xl">
            {title}
          </h1>
          <p className="text-white/80 text-lg max-w-2xl mb-6">{tagline}</p>

          {/* Quick stats strip */}
          <div className="flex flex-wrap gap-4">
            {stats.map((s) => {
              const Icon = ICON_MAP[s.icon];
              return (
                <div key={s.label} className="flex items-center gap-2 bg-white/15 backdrop-blur-sm rounded-full px-4 py-2">
                  <Icon className="h-4 w-4 text-gold"/>
                  <span className="text-white text-sm font-medium">{s.value}</span>
                  <span className="text-white/60 text-xs">{s.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Sticky price + CTA bar ───────────────────────── */}
      <div className="sticky top-[88px] z-30 bg-white border-b border-sand/40 shadow-sm">
        <div className="container-custom py-3 flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-6 overflow-x-auto">
            {TABS.map((t) => (
              <button
                key={t.id}
                onClick={() => setActiveTab(t.id)}
                className={`text-sm font-medium whitespace-nowrap pb-1 border-b-2 transition-colors ${
                  activeTab === t.id
                    ? "border-gold text-forest"
                    : "border-transparent text-dark/50 hover:text-dark"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-4 shrink-0">
            <div className="text-right hidden sm:block">
              <p className="text-xs text-dark/40">From</p>
              <p className="text-xl font-bold text-forest">{price}</p>
            </div>
            <Link href="/contact-us" className="btn-gold text-sm py-2.5 px-5 whitespace-nowrap">
              Book Now
            </Link>
          </div>
        </div>
      </div>

      {/* ── Main layout ──────────────────────────────────── */}
      <div className="container-custom py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

          {/* ── Left: content ───────────────────────────── */}
          <div className="lg:col-span-2 space-y-10">

            {/* Overview */}
            <div className="bg-white rounded-2xl p-7 border border-sand/30 shadow-sm">
              <h2 className="font-heading text-2xl font-bold text-forest mb-4">Overview</h2>
              <p className="text-dark/75 leading-relaxed text-[15px]">{overview}</p>
            </div>

            {/* Highlights */}
            <div className="bg-white rounded-2xl p-7 border border-sand/30 shadow-sm">
              <h2 className="font-heading text-2xl font-bold text-forest mb-5">Trip Highlights</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {highlights.map((h, i) => (
                  <div key={i} className="flex items-start gap-3 bg-cream rounded-xl p-3.5 border border-sand/30">
                    <div className="w-6 h-6 rounded-full bg-gold/20 flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="h-3.5 w-3.5 text-gold"/>
                    </div>
                    <span className="text-sm text-dark/80 leading-relaxed">{h}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Altitude profile */}
            {altitudeProfile && altitudeProfile.length > 0 && (
              <div className="bg-white rounded-2xl p-7 border border-sand/30 shadow-sm">
                <div className="flex items-center gap-2 mb-5">
                  <TrendingUp className="h-5 w-5 text-gold"/>
                  <h2 className="font-heading text-2xl font-bold text-forest">Altitude Profile</h2>
                </div>
                <AltitudeChart points={altitudeProfile}/>
                <div className="flex justify-between text-xs text-dark/40 mt-2">
                  <span>Day 1</span>
                  <span>Day {altitudeProfile[altitudeProfile.length - 1].day}</span>
                </div>
              </div>
            )}

            {/* Route map */}
            {mapEmbedUrl && (
              <div className="bg-white rounded-2xl p-7 border border-sand/30 shadow-sm">
                <div className="flex items-center gap-2 mb-5">
                  <MapPin className="h-5 w-5 text-gold"/>
                  <h2 className="font-heading text-2xl font-bold text-forest">Route Map</h2>
                </div>
                <div className="aspect-[16/9] rounded-xl overflow-hidden border border-sand/40">
                  <iframe
                    src={mapEmbedUrl}
                    width="100%" height="100%"
                    style={{ border: 0 }}
                    allowFullScreen loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title={`${title} route map`}
                  />
                </div>
              </div>
            )}

            {/* ── Tabs content ───────────────────────────── */}
            <div id="tab-content">

              {/* ITINERARY */}
              {activeTab === "itinerary" && (
                <div className="bg-white rounded-2xl border border-sand/30 shadow-sm overflow-hidden">
                  <div className="px-7 py-5 border-b border-sand/20 bg-cream/60">
                    <h2 className="font-heading text-2xl font-bold text-forest">Detailed Itinerary</h2>
                    <p className="text-sm text-dark/50 mt-1">{itinerary.length} days · Click a day to expand</p>
                  </div>
                  <div className="divide-y divide-sand/20">
                    {itinerary.map((day) => (
                      <div key={day.day}>
                        <button
                          className="w-full flex items-center gap-4 px-6 py-4 hover:bg-cream/50 transition-colors text-left"
                          onClick={() => setOpenDay(openDay === day.day ? null : day.day)}
                        >
                          <div className="w-10 h-10 rounded-full bg-forest text-white flex items-center justify-center font-bold text-sm shrink-0">
                            {day.day}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="font-semibold text-forest">{day.title}</p>
                            {day.altitude && (
                              <p className="text-xs text-dark/40 mt-0.5 flex items-center gap-1">
                                <Mountain className="h-3 w-3"/> {day.altitude}
                              </p>
                            )}
                          </div>
                          <ChevronDown className={`h-4 w-4 text-dark/40 shrink-0 transition-transform ${openDay === day.day ? "rotate-180" : ""}`}/>
                        </button>
                        {openDay === day.day && (
                          <div className="px-6 pb-5 pl-20 bg-cream/30">
                            <p className="text-sm text-dark/75 leading-relaxed mb-4">{day.description}</p>
                            {day.image && (
                              <img
                                src={day.image}
                                alt={day.imageAlt || day.title}
                                className="w-full max-h-72 object-cover rounded-xl border border-sand/40 mb-4"
                              />
                            )}
                            {day.video && (
                              <video
                                controls
                                preload="metadata"
                                poster={day.videoPoster}
                                className="w-full max-h-72 object-cover rounded-xl border border-sand/40 mb-4"
                              >
                                <source src={day.video} type="video/mp4" />
                              </video>
                            )}
                            {day.routeDetails && day.routeDetails.length > 0 && (
                              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 mb-4">
                                {day.routeDetails.map((detail) => (
                                  <div key={detail.label} className="bg-white px-3 py-2.5 rounded-xl border border-sand/40">
                                    <p className="text-[11px] uppercase tracking-wide text-dark/40">{detail.label}</p>
                                    <p className="text-sm font-semibold text-forest mt-0.5">{detail.value}</p>
                                  </div>
                                ))}
                              </div>
                            )}
                            <div className="flex flex-wrap gap-4 text-xs">
                              {day.walkingHours && (
                                <span className="flex items-center gap-1 bg-white px-3 py-1.5 rounded-full border border-sand/40 text-dark/60">
                                  🕐 {day.walkingHours}
                                </span>
                              )}
                              {day.distance && (
                                <span className="flex items-center gap-1 bg-white px-3 py-1.5 rounded-full border border-sand/40 text-dark/60">
                                  <Compass className="h-3 w-3 text-gold"/> {day.distance}
                                </span>
                              )}
                              {day.meals && (
                                <span className="flex items-center gap-1 bg-white px-3 py-1.5 rounded-full border border-sand/40 text-dark/60">
                                  🍽 {day.meals}
                                </span>
                              )}
                              {day.accommodation && (
                                <span className="flex items-center gap-1 bg-white px-3 py-1.5 rounded-full border border-sand/40 text-dark/60">
                                  🏨 {day.accommodation}
                                </span>
                              )}
                            </div>
                            {day.notes && (
                              <p className="mt-3 text-xs text-amber-800 leading-relaxed bg-amber-50 border border-amber-200 rounded-xl p-3">
                                ⚠️ {day.notes}
                              </p>
                            )}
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
                      <div className="w-7 h-7 rounded-full bg-green-100 flex items-center justify-center">
                        <Check className="h-4 w-4 text-green-600"/>
                      </div>
                      <h3 className="font-heading text-lg font-bold text-forest">Cost Includes</h3>
                    </div>
                    <ul className="space-y-2.5">
                      {includes.map((item, i) => (
                        <li key={i} className="flex items-start gap-2.5 text-sm text-dark/75">
                          <Check className="h-4 w-4 text-green-500 shrink-0 mt-0.5"/>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="bg-white rounded-2xl border border-sand/30 shadow-sm p-6">
                    <div className="flex items-center gap-2 mb-5">
                      <div className="w-7 h-7 rounded-full bg-red-100 flex items-center justify-center">
                        <X className="h-4 w-4 text-red-500"/>
                      </div>
                      <h3 className="font-heading text-lg font-bold text-forest">Cost Excludes</h3>
                    </div>
                    <ul className="space-y-2.5">
                      {excludes.map((item, i) => (
                        <li key={i} className="flex items-start gap-2.5 text-sm text-dark/75">
                          <X className="h-4 w-4 text-red-400 shrink-0 mt-0.5"/>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {/* FIXED DEPARTURES */}
              {activeTab === "departures" && (
                <div className="bg-white rounded-2xl border border-sand/30 shadow-sm overflow-hidden">
                  <div className="px-7 py-5 border-b border-sand/20 bg-cream/60">
                    <h2 className="font-heading text-2xl font-bold text-forest">Fixed Departures 2025</h2>
                    <p className="text-sm text-dark/50 mt-1">Join a group or book a private departure</p>
                  </div>
                  {departures && departures.length > 0 ? (
                    <div className="divide-y divide-sand/20">
                      {departures.map((dep, i) => (
                        <div key={i} className="flex items-center justify-between px-7 py-4 hover:bg-cream/30 transition-colors">
                          <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-xl bg-forest/10 flex items-center justify-center">
                              <Calendar className="h-5 w-5 text-forest"/>
                            </div>
                            <div>
                              <p className="font-semibold text-dark">{dep.date}</p>
                              <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                                dep.status === "Available" ? "bg-green-100 text-green-700" :
                                dep.status === "Limited" ? "bg-amber-100 text-amber-700" :
                                "bg-red-100 text-red-500"
                              }`}>
                                {dep.status}
                              </span>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="font-bold text-forest">{dep.price}</p>
                            <Link href="/contact-us" className="text-xs text-gold hover:underline">Book →</Link>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="p-10 text-center">
                      <p className="text-dark/50 mb-4">Contact us for available departure dates.</p>
                      <Link href="/contact-us" className="btn-primary text-sm">Request a Date</Link>
                    </div>
                  )}
                  <div className="px-7 py-4 bg-cream/40 border-t border-sand/20">
                    <p className="text-xs text-dark/50">
                      💡 Private departures available on any date. Contact us to arrange.
                    </p>
                  </div>
                </div>
              )}

              {/* USEFUL INFO */}
              {activeTab === "useful" && (
                <div className="space-y-4">
                  {usefulInfo && usefulInfo.map((info, i) => (
                    <div key={i} className="bg-white rounded-2xl border border-sand/30 shadow-sm p-6">
                      <div className="flex items-center gap-2 mb-3">
                        <Info className="h-5 w-5 text-gold"/>
                        <h3 className="font-heading text-lg font-semibold text-forest">{info.title}</h3>
                      </div>
                      <p className="text-sm text-dark/75 leading-relaxed">{info.content}</p>
                    </div>
                  ))}
                </div>
              )}

              {/* FAQ */}
              {activeTab === "faq" && (
                <div className="bg-white rounded-2xl border border-sand/30 shadow-sm overflow-hidden">
                  <div className="px-7 py-5 border-b border-sand/20 bg-cream/60">
                    <h2 className="font-heading text-2xl font-bold text-forest">Frequently Asked Questions</h2>
                  </div>
                  <div className="divide-y divide-sand/20">
                    {faqs && faqs.map((faq, i) => (
                      <div key={i}>
                        <button
                          className="w-full flex items-start justify-between gap-4 px-7 py-5 hover:bg-cream/40 transition-colors text-left"
                          onClick={() => setOpenFaq(openFaq === i ? null : i)}
                        >
                          <span className="font-semibold text-forest text-sm leading-relaxed">{faq.q}</span>
                          <ChevronDown className={`h-4 w-4 text-dark/40 shrink-0 mt-0.5 transition-transform ${openFaq === i ? "rotate-180" : ""}`}/>
                        </button>
                        {openFaq === i && (
                          <div className="px-7 pb-5">
                            <p className="text-sm text-dark/70 leading-relaxed bg-cream/50 rounded-xl p-4">{faq.a}</p>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

            </div>
          </div>

          {/* ── Right: sidebar ──────────────────────────── */}
          <div className="lg:col-span-1">
            <div className="sticky top-36 space-y-5">

              {/* Price + Book */}
              <div className="bg-forest text-white rounded-2xl p-6 shadow-lg">
                <p className="text-white/60 text-sm mb-1">Starting from</p>
                <p className="font-heading text-3xl font-bold text-gold mb-1">{price}</p>
                <p className="text-white/50 text-xs mb-5">per person · all inclusive</p>
                <Link href="/contact-us" className="btn-gold w-full text-center block py-3 mb-3">
                  Book This Trip
                </Link>
                <a href="tel:+9779851029613" className="flex items-center justify-center gap-2 text-sm text-white/70 hover:text-white transition-colors">
                  <Phone className="h-4 w-4"/>
                  +977 985 102 9613
                </a>
              </div>

              {/* Quick facts */}
              <div className="bg-white rounded-2xl border border-sand/30 p-5 shadow-sm space-y-3">
                <h3 className="font-semibold text-forest text-sm uppercase tracking-wider">Quick Facts</h3>
                {stats.map((s) => {
                  const Icon = ICON_MAP[s.icon];
                  return (
                    <div key={s.label} className="flex items-center justify-between text-sm border-b border-sand/20 pb-2.5 last:border-0 last:pb-0">
                      <div className="flex items-center gap-2 text-dark/50">
                        <Icon className="h-4 w-4 text-gold"/>
                        {s.label}
                      </div>
                      <span className="font-semibold text-forest">{s.value}</span>
                    </div>
                  );
                })}
              </div>

              {/* Free enquiry */}
              <div className="bg-cream rounded-2xl border border-sand/30 p-5 text-center">
                <p className="text-sm font-semibold text-forest mb-1">Need help choosing?</p>
                <p className="text-xs text-dark/50 mb-4">Our experts are available 24/7 to help plan your trek.</p>
                <Link href="/contact-us" className="btn-secondary text-sm py-2.5 w-full text-center block">
                  Free Consultation
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Related packages ─────────────────────────────── */}
      {relatedPackages && relatedPackages.length > 0 && (
        <section className="py-14 bg-white border-t border-sand/30">
          <div className="container-custom">
            <h2 className="font-heading text-2xl font-bold text-forest mb-6">Similar Climbs You May Like</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedPackages.map((pkg) => (
                <Link key={pkg.href} href={pkg.href}
                  className="group bg-cream rounded-2xl overflow-hidden border border-sand/30 card-hover flex gap-4 p-4">
                  <div className="relative w-20 h-20 rounded-xl overflow-hidden shrink-0">
                    <Image src={pkg.image} alt={pkg.title} fill className="object-cover group-hover:scale-110 transition-transform duration-500" sizes="80px"/>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-forest text-sm group-hover:text-gold transition-colors line-clamp-2">{pkg.title}</h3>
                    <p className="text-xs text-dark/50 mt-1">{pkg.duration}</p>
                    <p className="text-sm font-bold text-forest mt-1">{pkg.price}</p>
                  </div>
                  <ArrowRight className="h-4 w-4 text-gold shrink-0 self-center"/>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

    </div>
  );
}
