import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageHero from "@/components/animations/PageHero";
import FadeIn from "@/components/animations/FadeIn";
import StaggerChildren from "@/components/animations/StaggerChildren";
import { Mountain, ArrowRight } from "lucide-react";

export const metadata = {
  title: "Peak Climbing in Nepal — All Regions",
  description:
    "Conquer Nepal's iconic trekking peaks across the Everest, Annapurna, Manaslu, Langtang, Rolwaling and Dhaulagiri regions. Expert-guided expeditions with full itineraries, altitude charts and Google maps.",
};

const REGIONS = [
  {
    slug: "everest-region",
    name: "Everest Region",
    peaks: 10,
    description: "Island Peak, Mera Peak, Lobuche East and Nirekha in the shadow of the world's highest mountain.",
    image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800&q=80&auto=format&fit=crop",
    maxAlt: "6,476m",
    badge: "Most Popular",
  },
  {
    slug: "annapurna-region",
    name: "Annapurna Region",
    peaks: 7,
    description: "Mardi Himal, Chulu East & West, Tharpu Chuli, Singu Chuli and Pisang Peak — sanctuaries and circuits.",
    image: "https://images.unsplash.com/photo-1565073182887-6bcefbe225b1?w=800&q=80&auto=format&fit=crop",
    maxAlt: "6,584m",
    badge: "",
  },
  {
    slug: "manaslu-region",
    name: "Manaslu Region",
    peaks: 11,
    description: "From the accessible Larkya Peak to the mighty Manaslu (8,163m) — remote, restricted and spectacular.",
    image: "https://images.unsplash.com/photo-1529444433747-6e63fd64b7c5?w=800&q=80&auto=format&fit=crop",
    maxAlt: "8,163m",
    badge: "",
  },
  {
    slug: "langtang-region",
    name: "Langtang Region",
    peaks: 5,
    description: "Yala Peak, Naya Kanga and Gangchempo — close to Kathmandu, far from the crowds.",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80&auto=format&fit=crop",
    maxAlt: "7,246m",
    badge: "Close to Kathmandu",
  },
  {
    slug: "rolwaling-region",
    name: "Rolwaling Region",
    peaks: 5,
    description: "Pachermo, Ramdung Go, Dragkar Go and the legendary Tashi Lapcha pass — Nepal's wildest valley.",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=80&auto=format&fit=crop",
    maxAlt: "6,793m",
    badge: "Wild & Remote",
  },
  {
    slug: "dhaulagiri-region",
    name: "Dhaulagiri Region",
    peaks: 1,
    description: "Dhampus Peak climbing in the Myagdi district — remote wilderness in the shadow of Dhaulagiri I.",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=800&q=80&auto=format&fit=crop",
    maxAlt: "6,012m",
    badge: "Remote",
  },
];

export default function PeakClimbingIndexPage() {
  const totalPeaks = REGIONS.reduce((s, r) => s + r.peaks, 0);

  return (
    <>
      <Navbar />

      {/* Hero */}
      <section className="relative h-[55vh] min-h-[380px] flex items-end overflow-hidden mt-[88px]">
        <Image
          src="https://images.unsplash.com/photo-1575728252059-db39e3f98f27?w=1600&q=80&auto=format&fit=crop"
          alt="Peak climbing in Nepal"
          fill className="object-cover scale-105" priority
        />
        <div className="absolute inset-0 bg-forest/60" />
        <PageHero className="relative container-custom pb-12">
          <p data-hero className="text-gold text-xs uppercase tracking-[0.3em] mb-2 opacity-0">High Altitude</p>
          <h1 data-hero className="heading-lg text-white mb-3 opacity-0">Peak Climbing in Nepal</h1>
          <p data-hero className="text-white/80 max-w-2xl opacity-0">
            {totalPeaks} climbing packages across {REGIONS.length} regions — from beginner-friendly 5,000m summits to serious 7,000m expeditions. Every package includes a full itinerary, altitude chart and Google route map.
          </p>
        </PageHero>
      </section>

      {/* Stats bar */}
      <div className="bg-forest text-white py-4 border-b border-white/10">
        <div className="container-custom flex flex-wrap gap-8 justify-center sm:justify-start">
          {[
            { label: "Regions", value: REGIONS.length.toString() },
            { label: "Climbing Packages", value: totalPeaks.toString() },
            { label: "Max Summit", value: "8,163m" },
            { label: "Best Seasons", value: "Mar–May · Sep–Nov" },
          ].map(s => (
            <div key={s.label}>
              <p className="text-gold font-bold text-xl">{s.value}</p>
              <p className="text-white/60 text-xs uppercase tracking-wider">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Region cards */}
      <section className="section-padding">
        <div className="container-custom">
          <FadeIn className="mb-10">
            <p className="text-gold text-sm uppercase tracking-widest mb-2">Browse by Region</p>
            <h2 className="heading-md text-forest">Choose Your Climbing Region</h2>
            <p className="text-dark/60 mt-3 max-w-2xl">
              Each region offers a distinct character — from the high glaciers of the Everest region to the wild Rolwaling valley. Open a region to browse all packages with full details.
            </p>
          </FadeIn>

          <StaggerChildren className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {REGIONS.map(region => (
              <Link key={region.slug} href={`/peak-climbing/${region.slug}`}
                className="group bg-white rounded-2xl overflow-hidden border border-sand/30 card-hover">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image src={region.image} alt={region.name} fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width:768px) 100vw, 33vw" />
                  {region.badge && (
                    <span className="absolute top-3 left-3 bg-gold text-white text-[10px] font-semibold uppercase px-2.5 py-1 rounded-full">
                      {region.badge}
                    </span>
                  )}
                  <div className="absolute bottom-3 right-3 bg-forest/80 backdrop-blur-sm text-white text-xs px-3 py-1.5 rounded-full flex items-center gap-1.5">
                    <Mountain className="h-3 w-3 text-gold" />
                    Up to {region.maxAlt}
                  </div>
                </div>
                <div className="p-5">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h3 className="font-heading text-lg font-semibold text-forest group-hover:text-gold transition-colors">{region.name}</h3>
                    <span className="text-xs bg-cream border border-sand/40 text-dark/60 px-2 py-1 rounded-full whitespace-nowrap shrink-0">{region.peaks} peak{region.peaks !== 1 ? "s" : ""}</span>
                  </div>
                  <p className="text-sm text-dark/60 leading-relaxed mb-4">{region.description}</p>
                  <div className="flex items-center gap-1 text-gold text-sm font-medium">
                    View Packages <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            ))}
          </StaggerChildren>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-forest text-white text-center">
        <FadeIn className="container-custom max-w-2xl mx-auto">
          <Mountain className="h-10 w-10 text-gold mx-auto mb-4" />
          <h2 className="font-heading text-2xl font-bold mb-3">Can't Find What You're Looking For?</h2>
          <p className="text-white/70 mb-7 text-sm max-w-lg mx-auto">
            We arrange custom peak climbing expeditions across all Himalayan regions. Tell us your summit objective and we'll design a bespoke itinerary.
          </p>
          <Link href="/contact-us" className="btn-gold">Plan a Custom Expedition</Link>
        </FadeIn>
      </section>

      <Footer />
    </>
  );
}
