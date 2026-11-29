import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageHero from "@/components/animations/PageHero";
import FadeIn from "@/components/animations/FadeIn";
import StaggerChildren from "@/components/animations/StaggerChildren";
import { MapPin, Calendar, ChevronRight, ArrowRight, TrendingUp } from "lucide-react";

/* ─── Altitude chart (same SVG approach as ClimbingDetailPage) ───── */
export interface AltitudePoint { day: number; label: string; altitude: number; }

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
        <defs>
          <linearGradient id="placeAltGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#C69A55" stopOpacity="0.35"/>
            <stop offset="100%" stopColor="#C69A55" stopOpacity="0.03"/>
          </linearGradient>
        </defs>
        <path d={areaD} fill="url(#placeAltGrad)"/>
        <path d={pathD} fill="none" stroke="#C69A55" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round"/>
        {xs.map((x, i) => (
          <g key={i}>
            <circle cx={x} cy={ys[i]} r="4" fill="#C69A55" stroke="#fff" strokeWidth="2"/>
            {i % Math.ceil(points.length / 10) === 0 && (
              <text x={x} y={H + 14} textAnchor="middle" fontSize="9" fill="#666">D{points[i].day}</text>
            )}
          </g>
        ))}
        {(() => {
          const maxIdx = points.findIndex((p) => p.altitude === max);
          return (
            <text x={xs[maxIdx]} y={ys[maxIdx] - 10} textAnchor="middle" fontSize="10" fill="#173D32" fontWeight="600">
              {(max / 1000).toFixed(2)}km
            </text>
          );
        })()}
      </svg>
    </div>
  );
}

export interface PlaceStat {
  label: string;
  value: string;
}

export interface RelatedPackage {
  title: string;
  href: string;
  duration?: string;
  difficulty?: string;
  price?: string;
  image?: string;
}

export interface PlaceInfoProps {
  heroImage: string;
  heroAlt: string;
  breadcrumb: { label: string; href: string }[];
  name: string;
  tagline: string;
  description: string;
  fullDescription?: string;
  stats?: PlaceStat[];
  highlights?: string[];
  bestTime?: string;
  howToGet?: string;
  gallery?: string[];
  relatedPackages?: RelatedPackage[];
  relatedPlaces?: { title: string; href: string; image: string; description: string }[];
  enquireHref?: string;
  altitudeProfile?: AltitudePoint[];
  mapEmbedUrl?: string;
}

export default function PlaceInfoPage({
  heroImage,
  heroAlt,
  breadcrumb,
  name,
  tagline,
  description,
  fullDescription,
  stats,
  highlights,
  bestTime,
  howToGet,
  gallery,
  relatedPackages,
  relatedPlaces,
  enquireHref = "/contact-us",
  altitudeProfile,
  mapEmbedUrl,
}: PlaceInfoProps) {
  return (
    <>
      <Navbar />

      {/* Hero */}
      <section className="relative h-[55vh] min-h-[380px] flex items-end overflow-hidden mt-[88px]">
        <Image src={heroImage} alt={heroAlt} fill className="object-cover scale-105" priority />
        <div className="absolute inset-0 bg-forest/55" />
        <PageHero className="relative container-custom pb-12">
          {/* Breadcrumb */}
          <nav data-hero className="flex items-center gap-1.5 text-sm text-white/70 mb-3 opacity-0 flex-wrap">
            {breadcrumb.map((crumb, i) => (
              <span key={crumb.href} className="flex items-center gap-1.5">
                {i > 0 && <ChevronRight className="h-3 w-3" />}
                <Link href={crumb.href} className="hover:text-gold transition-colors">
                  {crumb.label}
                </Link>
              </span>
            ))}
            <ChevronRight className="h-3 w-3" />
            <span className="text-gold">{name}</span>
          </nav>
          <h1 data-hero className="heading-lg text-white mb-3 opacity-0">{name}</h1>
          <p data-hero className="text-white/80 max-w-2xl opacity-0">{tagline}</p>
        </PageHero>
      </section>

      {/* Stats bar */}
      {stats && stats.length > 0 && (
        <div className="bg-white border-b border-sand/30 sticky top-[88px] z-30">
          <div className="container-custom py-3 flex flex-wrap gap-6">
            {stats.map((stat) => (
              <div key={stat.label} className="flex items-center gap-2 text-sm">
                <span className="text-gold font-semibold">{stat.value}</span>
                <span className="text-dark/50">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="container-custom py-14">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-14">

          {/* Main content */}
          <div className="lg:col-span-2 space-y-12">

            {/* Overview */}
            <FadeIn>
              <h2 className="heading-md text-forest mb-4">Overview</h2>
              <p className="text-dark/80 leading-relaxed text-lg">{description}</p>
              {fullDescription && (
                <p className="text-dark/70 leading-relaxed mt-4">{fullDescription}</p>
              )}
            </FadeIn>

            {/* Highlights */}
            {highlights && highlights.length > 0 && (
              <FadeIn>
                <h2 className="heading-md text-forest mb-5">Highlights</h2>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {highlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-3 bg-cream rounded-xl p-4 border border-sand/30">
                      <span className="text-gold font-bold text-lg leading-none mt-0.5">✓</span>
                      <span className="text-dark/80 text-sm leading-relaxed">{h}</span>
                    </li>
                  ))}
                </ul>
              </FadeIn>
            )}

            {/* Altitude profile */}
            {altitudeProfile && altitudeProfile.length > 0 && (
              <FadeIn>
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
              </FadeIn>
            )}

            {/* Route map */}
            {mapEmbedUrl && (
              <FadeIn>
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
                      title="Route map"
                    />
                  </div>
                </div>
              </FadeIn>
            )}

            {/* Best time & How to get there */}
            {(bestTime || howToGet) && (
              <FadeIn>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {bestTime && (
                    <div className="bg-cream rounded-2xl border border-sand/30 p-6">
                      <div className="flex items-center gap-2 mb-3">
                        <Calendar className="h-5 w-5 text-gold" />
                        <h3 className="font-heading text-lg font-semibold text-forest">Best Time to Visit</h3>
                      </div>
                      <p className="text-dark/70 text-sm leading-relaxed">{bestTime}</p>
                    </div>
                  )}
                  {howToGet && (
                    <div className="bg-cream rounded-2xl border border-sand/30 p-6">
                      <div className="flex items-center gap-2 mb-3">
                        <MapPin className="h-5 w-5 text-gold" />
                        <h3 className="font-heading text-lg font-semibold text-forest">How to Get There</h3>
                      </div>
                      <p className="text-dark/70 text-sm leading-relaxed">{howToGet}</p>
                    </div>
                  )}
                </div>
              </FadeIn>
            )}

            {/* Gallery */}
            {gallery && gallery.length > 0 && (
              <FadeIn>
                <h2 className="heading-md text-forest mb-5">Gallery</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {gallery.map((img, i) => (
                    <div key={i} className="relative aspect-square rounded-xl overflow-hidden">
                      <Image src={img} alt={`${name} photo ${i + 1}`} fill className="object-cover hover:scale-105 transition-transform duration-500" sizes="300px" />
                    </div>
                  ))}
                </div>
              </FadeIn>
            )}

            {/* Related packages */}
            {relatedPackages && relatedPackages.length > 0 && (
              <FadeIn>
                <h2 className="heading-md text-forest mb-6">Trek Packages to {name}</h2>
                <StaggerChildren className="space-y-4">
                  {relatedPackages.map((pkg) => (
                    <Link
                      key={pkg.href}
                      href={pkg.href}
                      className="flex items-center gap-5 bg-white rounded-2xl border border-sand/30 p-4 card-hover group"
                    >
                      {pkg.image && (
                        <div className="relative w-20 h-20 rounded-xl overflow-hidden shrink-0">
                          <Image src={pkg.image} alt={pkg.title} fill className="object-cover" sizes="80px" />
                        </div>
                      )}
                      <div className="flex-1 min-w-0">
                        <h3 className="font-heading font-semibold text-forest group-hover:text-gold transition-colors truncate">
                          {pkg.title}
                        </h3>
                        <div className="flex gap-3 text-xs text-dark/50 mt-1">
                          {pkg.duration && <span>{pkg.duration}</span>}
                          {pkg.difficulty && <><span>·</span><span>{pkg.difficulty}</span></>}
                          {pkg.price && <><span>·</span><span className="font-semibold text-forest">{pkg.price}</span></>}
                        </div>
                      </div>
                      <ArrowRight className="h-5 w-5 text-gold shrink-0" />
                    </Link>
                  ))}
                </StaggerChildren>
              </FadeIn>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <FadeIn direction="left" className="sticky top-32 space-y-5">
              {/* Enquire card */}
              <div className="bg-forest text-white rounded-2xl p-6">
                <h3 className="font-heading text-xl font-bold mb-2">Plan Your Visit</h3>
                <p className="text-white/70 text-sm mb-5">
                  Let our expert team create the perfect itinerary for your {name} adventure.
                </p>
                <Link href={enquireHref} className="btn-gold w-full text-center block py-3">
                  Enquire Now
                </Link>
                <Link href="/contact-us" className="mt-3 block text-center text-sm text-white/60 hover:text-white transition-colors">
                  or call us 24/7 →
                </Link>
              </div>

              {/* Quick info */}
              {stats && stats.length > 0 && (
                <div className="bg-white rounded-2xl border border-sand/30 p-5 space-y-3">
                  <h3 className="font-semibold text-forest text-sm uppercase tracking-wider">Quick Info</h3>
                  {stats.map((stat) => (
                    <div key={stat.label} className="flex justify-between text-sm border-b border-sand/20 pb-2 last:border-0 last:pb-0">
                      <span className="text-dark/50">{stat.label}</span>
                      <span className="font-semibold text-forest">{stat.value}</span>
                    </div>
                  ))}
                </div>
              )}
            </FadeIn>
          </div>
        </div>
      </div>

      {/* Related places */}
      {relatedPlaces && relatedPlaces.length > 0 && (
        <section className="section-padding bg-cream">
          <div className="container-custom">
            <FadeIn className="mb-8">
              <h2 className="heading-md text-forest">Also in This Region</h2>
            </FadeIn>
            <StaggerChildren className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedPlaces.map((place) => (
                <Link
                  key={place.href}
                  href={place.href}
                  className="group bg-white rounded-2xl overflow-hidden border border-sand/30 card-hover"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image src={place.image} alt={place.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" sizes="(max-width:768px) 100vw, 33vw" />
                  </div>
                  <div className="p-4">
                    <h3 className="font-heading font-semibold text-forest group-hover:text-gold transition-colors">{place.title}</h3>
                    <p className="text-xs text-dark/60 mt-1 line-clamp-2">{place.description}</p>
                  </div>
                </Link>
              ))}
            </StaggerChildren>
          </div>
        </section>
      )}

      <Footer />
    </>
  );
}
