import Link from "next/link";
import Image from "next/image";
import { prisma } from "@/lib/db";
import { formatPrice } from "@/lib/utils";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageHero from "@/components/animations/PageHero";
import FadeIn from "@/components/animations/FadeIn";
import StaggerChildren from "@/components/animations/StaggerChildren";

export const dynamic = "force-dynamic";
export const metadata = {
  title: "Trekking Packages in Nepal",
  description:
    "Explore our complete range of trekking packages across the Himalayas including Everest, Annapurna, Langtang, Manaslu and more.",
};

export default async function TrekkingPage() {
  const packages = await prisma.package
    .findMany({
      where: { isPublished: true, category: "TREKKING" },
      include: { destination: true },
      orderBy: { isFeatured: "desc" },
    })
    .catch(() => []);

  return (
    <>
      <Navbar />

      {/* Hero */}
      <section className="relative h-[50vh] min-h-[340px] flex items-end overflow-hidden mt-[88px]">
        <Image
          src="https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=1600"
          alt="Trekking in Nepal"
          fill
          className="object-cover scale-105"
          priority
        />
        <div className="absolute inset-0 bg-forest/60" />
        <PageHero className="relative container-custom pb-12">
          <p data-hero className="text-gold text-xs uppercase tracking-[0.3em] mb-2 opacity-0">
            Nepal Guide Treks &amp; Expedition (P) Ltd.
          </p>
          <h1 data-hero className="heading-lg text-white mb-3 opacity-0">
            Trekking in Nepal
          </h1>
          <p data-hero className="text-white/80 max-w-xl opacity-0">
            Discover world-famous trekking routes through the majestic Himalayas.
          </p>
        </PageHero>
      </section>

      {/* Packages Grid */}
      <section className="section-padding">
        <div className="container-custom">
          <FadeIn className="mb-10 text-center">
            <p className="text-gold text-sm uppercase tracking-widest mb-2">Our Packages</p>
            <h2 className="heading-md text-forest">Choose Your Trek</h2>
          </FadeIn>

          {packages.length > 0 ? (
            <StaggerChildren className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {packages.map((pkg) => (
                <Link
                  key={pkg.id}
                  href={`/packages/${pkg.slug}`}
                  className="group bg-white rounded-2xl overflow-hidden border border-sand/30 card-hover"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={
                        pkg.coverImage ||
                        "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800"
                      }
                      alt={pkg.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width:768px) 100vw, 33vw"
                    />
                    {pkg.isFeatured && (
                      <span className="absolute top-3 left-3 bg-gold text-white text-[10px] font-semibold uppercase px-2.5 py-1 rounded-full">
                        Popular
                      </span>
                    )}
                  </div>
                  <div className="p-5">
                    <p className="text-xs text-gold uppercase tracking-wider mb-1">
                      {pkg.destination?.name || "Nepal"}
                    </p>
                    <h3 className="font-heading text-lg font-semibold text-forest mb-2 group-hover:text-gold transition-colors">
                      {pkg.title}
                    </h3>
                    <div className="flex gap-3 text-xs text-dark/60 mb-3">
                      <span>{pkg.duration} Days</span>
                      <span>&bull;</span>
                      <span>{pkg.difficulty}</span>
                      {pkg.maxAltitude && (
                        <>
                          <span>&bull;</span>
                          <span>{pkg.maxAltitude.toLocaleString()}m</span>
                        </>
                      )}
                    </div>
                    <p className="text-lg font-bold text-forest">
                      {formatPrice(Number(pkg.discountedPrice || pkg.price))}
                      <span className="text-xs font-normal text-dark/50"> / person</span>
                    </p>
                  </div>
                </Link>
              ))}
            </StaggerChildren>
          ) : (
            <FadeIn className="text-center py-20">
              <p className="text-dark/50">No packages found. Please seed the database.</p>
            </FadeIn>
          )}
        </div>
      </section>

      <Footer />
    </>
  );
}
