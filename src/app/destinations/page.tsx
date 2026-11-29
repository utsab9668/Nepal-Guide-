import Link from "next/link";
import Image from "next/image";
import { prisma } from "@/lib/db";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageHero from "@/components/animations/PageHero";
import FadeIn from "@/components/animations/FadeIn";
import StaggerChildren from "@/components/animations/StaggerChildren";

export const dynamic = "force-dynamic";
export const metadata = {
  title: "Destinations in Nepal",
  description:
    "Explore the best trekking destinations in Nepal including Everest, Annapurna, Langtang, Manaslu, Mustang and more.",
};

export default async function DestinationsPage() {
  const destinations = await prisma.destination
    .findMany({
      where: { isPublished: true },
      include: { _count: { select: { packages: true } } },
      orderBy: { sortOrder: "asc" },
    })
    .catch(() => []);

  return (
    <>
      <Navbar />

      {/* Hero */}
      <section className="relative h-[50vh] min-h-[340px] flex items-end overflow-hidden mt-[88px]">
        <Image
          src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1600"
          alt="Nepal destinations"
          fill
          className="object-cover scale-105"
          priority
        />
        <div className="absolute inset-0 bg-forest/60" />
        <PageHero className="relative container-custom pb-12">
          <p data-hero className="text-gold text-xs uppercase tracking-[0.3em] mb-2 opacity-0">
            Explore Nepal
          </p>
          <h1 data-hero className="heading-lg text-white mb-3 opacity-0">
            Destinations
          </h1>
          <p data-hero className="text-white/80 max-w-xl opacity-0">
            From the iconic Everest Region to the remote Dolpo, discover Nepal&apos;s most
            spectacular trekking destinations.
          </p>
        </PageHero>
      </section>

      {/* Grid */}
      <section className="section-padding">
        <div className="container-custom">
          <FadeIn className="text-center mb-12">
            <p className="text-gold text-sm uppercase tracking-widest mb-2">Where to Go</p>
            <h2 className="heading-md text-forest">Pick Your Region</h2>
          </FadeIn>

          {destinations.length > 0 ? (
            <StaggerChildren className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {destinations.map((dest) => (
                <Link
                  key={dest.id}
                  href={`/destinations/${dest.slug}`}
                  className="group relative aspect-[4/5] rounded-2xl overflow-hidden card-hover"
                >
                  <Image
                    src={
                      dest.coverImage ||
                      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800"
                    }
                    alt={dest.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    sizes="(max-width:768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-card-gradient" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                    <h2 className="font-heading text-2xl font-bold mb-1">{dest.name}</h2>
                    <p className="text-white/70 text-sm mb-3 line-clamp-2">
                      {dest.shortDescription}
                    </p>
                    <div className="flex items-center justify-between text-xs text-white/60">
                      <span>{dest._count.packages} packages</span>
                      {dest.highestElevation && (
                        <span>{dest.highestElevation.toLocaleString()}m</span>
                      )}
                    </div>
                  </div>
                </Link>
              ))}
            </StaggerChildren>
          ) : (
            <FadeIn className="text-center py-20">
              <p className="text-dark/50">Destinations coming soon.</p>
            </FadeIn>
          )}
        </div>
      </section>

      <Footer />
    </>
  );
}
