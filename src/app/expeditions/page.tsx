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
  title: "Himalayan Expeditions in Nepal",
  description:
    "Full mountaineering expeditions to Nepal's 8000m peaks. Expert support, full logistics, and experienced high-altitude guides.",
};

export default async function ExpeditionsPage() {
  const packages = await prisma.package
    .findMany({
      where: { isPublished: true, category: "EXPEDITION" },
      include: { destination: true },
      orderBy: { isFeatured: "desc" },
    })
    .catch(() => []);

  return (
    <>
      <Navbar />

      <section className="relative h-[50vh] min-h-[340px] flex items-end overflow-hidden mt-[88px]">
        <Image
          src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1600"
          alt="Himalayan expedition"
          fill
          className="object-cover scale-105"
          priority
        />
        <div className="absolute inset-0 bg-forest/70" />
        <PageHero className="relative container-custom pb-12">
          <p data-hero className="text-gold text-xs uppercase tracking-[0.3em] mb-2 opacity-0">
            8000m &amp; Beyond
          </p>
          <h1 data-hero className="heading-lg text-white mb-3 opacity-0">
            Expeditions
          </h1>
          <p data-hero className="text-white/80 max-w-xl opacity-0">
            Embark on full-scale mountaineering expeditions to Nepal&apos;s highest peaks,
            fully supported by our expert team.
          </p>
        </PageHero>
      </section>

      <section className="section-padding">
        <div className="container-custom">
          <FadeIn className="mb-10 text-center">
            <p className="text-gold text-sm uppercase tracking-widest mb-2">Full Expeditions</p>
            <h2 className="heading-md text-forest">World&apos;s Highest Peaks</h2>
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
              <p className="text-dark/50 mb-6">
                Expedition packages coming soon. Contact us for details.
              </p>
              <Link href="/contact-us" className="btn-primary">
                Enquire Now
              </Link>
            </FadeIn>
          )}
        </div>
      </section>
      <Footer />
    </>
  );
}
