import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { prisma } from "@/lib/db";
import { formatPrice } from "@/lib/utils";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageHero from "@/components/animations/PageHero";
import FadeIn from "@/components/animations/FadeIn";
import StaggerChildren from "@/components/animations/StaggerChildren";
import { ChevronRight } from "lucide-react";

export const dynamic = "force-dynamic";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const dest = await prisma.destination.findUnique({ where: { slug } });
  if (!dest) return { title: "Destination Not Found" };
  return {
    title: dest.seoTitle || dest.name,
    description: dest.seoDescription || dest.shortDescription,
  };
}

export default async function DestinationPage({ params }: Props) {
  const { slug } = await params;
  const dest = await prisma.destination.findUnique({
    where: { slug, isPublished: true },
    include: {
      packages: {
        where: { isPublished: true },
        include: { destination: true },
      },
    },
  });

  if (!dest) notFound();

  return (
    <>
      <Navbar />

      {/* Hero */}
      <section className="relative h-[55vh] min-h-[380px] overflow-hidden">
        <Image
          src={
            dest.coverImage ||
            "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1600"
          }
          alt={dest.name}
          fill
          className="object-cover scale-105"
          priority
        />
        <div className="absolute inset-0 bg-forest/55" />
        <div className="absolute inset-0 flex items-end">
          <PageHero className="container-custom pb-12">
            <div data-hero className="flex items-center gap-2 text-sm text-white/70 mb-3 opacity-0">
              <Link href="/" className="hover:text-gold transition-colors">Home</Link>
              <ChevronRight className="h-3 w-3" />
              <Link href="/destinations" className="hover:text-gold transition-colors">Destinations</Link>
              <ChevronRight className="h-3 w-3" />
              <span className="text-gold">{dest.name}</span>
            </div>
            <h1 data-hero className="heading-lg text-white mb-2 opacity-0">{dest.name}</h1>
            {dest.highestElevation && (
              <p data-hero className="text-white/70 opacity-0">
                Highest elevation: {dest.highestElevation.toLocaleString()}m
              </p>
            )}
          </PageHero>
        </div>
      </section>

      {/* About */}
      <section className="section-padding">
        <div className="container-custom">
          <FadeIn className="max-w-3xl mb-14">
            <p className="text-gold text-sm uppercase tracking-widest mb-2">Overview</p>
            <h2 className="heading-md text-forest mb-4">About {dest.name}</h2>
            <p className="text-dark/80 leading-relaxed">
              {dest.description || dest.shortDescription}
            </p>
            {dest.bestSeason && (
              <p className="mt-4 text-sm text-dark/70">
                <strong className="text-forest">Best Season:</strong> {dest.bestSeason}
              </p>
            )}
          </FadeIn>

          {dest.packages.length > 0 && (
            <>
              <FadeIn className="mb-8">
                <h2 className="heading-md text-forest">Available Packages</h2>
              </FadeIn>
              <StaggerChildren className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {dest.packages.map((pkg) => (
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
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                        sizes="(max-width:768px) 100vw, 33vw"
                      />
                    </div>
                    <div className="p-5">
                      <h3 className="font-heading text-lg font-semibold text-forest group-hover:text-gold transition-colors">
                        {pkg.title}
                      </h3>
                      <div className="flex gap-3 text-xs text-dark/60 mt-1 mb-3">
                        <span>{pkg.duration} Days</span>
                        <span>&bull;</span>
                        <span>{pkg.difficulty}</span>
                      </div>
                      <p className="font-bold text-forest">
                        {formatPrice(Number(pkg.discountedPrice || pkg.price))}
                      </p>
                    </div>
                  </Link>
                ))}
              </StaggerChildren>
            </>
          )}
        </div>
      </section>
      <Footer />
    </>
  );
}
