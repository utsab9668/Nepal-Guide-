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
import BookingForm from "@/components/booking/BookingForm";
import { Clock, Mountain, Users, Calendar, Check, X, ChevronRight, Star } from "lucide-react";

export const dynamic = "force-dynamic";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const pkg = await prisma.package.findUnique({ where: { slug } });
  if (!pkg) return { title: "Package Not Found" };
  return {
    title: pkg.seoTitle || pkg.title,
    description: pkg.seoDescription || pkg.shortDescription,
  };
}

export default async function PackagePage({ params }: Props) {
  const { slug } = await params;
  const pkg = await prisma.package.findUnique({
    where: { slug, isPublished: true },
    include: {
      destination: true,
      itineraryDays: { orderBy: { dayNumber: "asc" } },
      inclusions: true,
      exclusions: true,
      faqs: { orderBy: { sortOrder: "asc" } },
      images: { orderBy: { sortOrder: "asc" } },
      reviews: { where: { isApproved: true }, take: 5 },
    },
  });

  if (!pkg) notFound();

  return (
    <>
      <Navbar />

      {/* Hero */}
      <section className="relative h-[65vh] min-h-[420px] overflow-hidden">
        <Image
          src={
            pkg.coverImage ||
            "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1600"
          }
          alt={pkg.title}
          fill
          className="object-cover scale-105"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-forest/55" />
        <div className="absolute inset-0 flex items-end">
          <PageHero className="container-custom pb-14">
            <div data-hero className="flex items-center gap-2 text-sm text-white/70 mb-3 opacity-0">
              <Link href="/" className="hover:text-gold transition-colors">Home</Link>
              <ChevronRight className="h-3 w-3" />
              <Link href="/trekking" className="hover:text-gold transition-colors">Trekking</Link>
              <ChevronRight className="h-3 w-3" />
              <span className="text-gold">{pkg.title}</span>
            </div>
            <h1 data-hero className="heading-lg text-white mb-3 opacity-0">{pkg.title}</h1>
            <p data-hero className="text-white/80 max-w-2xl opacity-0">{pkg.shortDescription}</p>
          </PageHero>
        </div>
      </section>

      {/* Sticky quick-info bar */}
      <div className="bg-white border-b border-sand/30 sticky top-[72px] z-40">
        <div className="container-custom py-4 flex flex-wrap gap-6 text-sm">
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-gold" />
            <span>{pkg.duration} Days</span>
          </div>
          {pkg.maxAltitude && (
            <div className="flex items-center gap-2">
              <Mountain className="h-4 w-4 text-gold" />
              <span>{pkg.maxAltitude.toLocaleString()}m</span>
            </div>
          )}
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4 text-gold" />
            <span>{pkg.groupSizeMin}–{pkg.groupSizeMax} People</span>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-gold" />
            <span>{pkg.difficulty}</span>
          </div>
          <div className="ml-auto font-bold text-forest text-lg">
            {pkg.discountedPrice ? (
              <>
                {formatPrice(Number(pkg.discountedPrice))}
                <span className="text-sm font-normal text-dark/40 line-through ml-2">
                  {formatPrice(Number(pkg.price))}
                </span>
              </>
            ) : (
              formatPrice(Number(pkg.price))
            )}
            <span className="text-xs font-normal text-dark/50"> / person</span>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="container-custom py-14">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-14">

            {/* Overview */}
            <FadeIn>
              <h2 className="heading-md text-forest mb-4">Overview</h2>
              <p className="text-dark/80 leading-relaxed">{pkg.description}</p>
            </FadeIn>

            {/* Highlights */}
            {pkg.highlights.length > 0 && (
              <FadeIn>
                <h2 className="heading-md text-forest mb-5">Highlights</h2>
                <StaggerChildren className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {pkg.highlights.map((h, i) => (
                    <div key={i} className="flex items-start gap-2 text-sm">
                      <Check className="h-4 w-4 text-gold mt-0.5 shrink-0" />
                      <span>{h}</span>
                    </div>
                  ))}
                </StaggerChildren>
              </FadeIn>
            )}

            {/* Itinerary */}
            {pkg.itineraryDays.length > 0 && (
              <FadeIn>
                <h2 className="heading-md text-forest mb-6">Detailed Itinerary</h2>
                <div className="space-y-3">
                  {pkg.itineraryDays.map((day) => (
                    <details
                      key={day.id}
                      className="group bg-cream rounded-xl border border-sand/30 overflow-hidden"
                    >
                      <summary className="flex items-center gap-4 p-4 cursor-pointer list-none">
                        <span className="flex items-center justify-center w-10 h-10 rounded-full bg-forest text-white text-sm font-bold shrink-0">
                          {day.dayNumber}
                        </span>
                        <span className="font-semibold text-forest">{day.title}</span>
                      </summary>
                      <div className="px-4 pb-4 pl-[4.5rem] text-sm text-dark/70 space-y-2">
                        <p>{day.description}</p>
                        <div className="flex flex-wrap gap-4 text-xs text-dark/50 pt-2">
                          {day.walkingHours && <span>⏱ {day.walkingHours}</span>}
                          {day.accommodation && <span>🏨 {day.accommodation}</span>}
                          {day.meals && <span>🍽 {day.meals}</span>}
                        </div>
                      </div>
                    </details>
                  ))}
                </div>
              </FadeIn>
            )}

            {/* Inclusions / Exclusions */}
            {(pkg.inclusions.length > 0 || pkg.exclusions.length > 0) && (
              <FadeIn>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  {pkg.inclusions.length > 0 && (
                    <div>
                      <h3 className="font-heading text-lg font-semibold text-forest mb-3">
                        Included
                      </h3>
                      <ul className="space-y-2">
                        {pkg.inclusions.map((inc) => (
                          <li key={inc.id} className="flex items-start gap-2 text-sm">
                            <Check className="h-4 w-4 text-green-600 mt-0.5 shrink-0" />
                            <span>{inc.item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {pkg.exclusions.length > 0 && (
                    <div>
                      <h3 className="font-heading text-lg font-semibold text-forest mb-3">
                        Excluded
                      </h3>
                      <ul className="space-y-2">
                        {pkg.exclusions.map((exc) => (
                          <li key={exc.id} className="flex items-start gap-2 text-sm">
                            <X className="h-4 w-4 text-red-500 mt-0.5 shrink-0" />
                            <span>{exc.item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </FadeIn>
            )}

            {/* Reviews */}
            {pkg.reviews.length > 0 && (
              <FadeIn>
                <h2 className="heading-md text-forest mb-6">Traveller Reviews</h2>
                <StaggerChildren className="space-y-4">
                  {pkg.reviews.map((review) => (
                    <div
                      key={review.id}
                      className="bg-white rounded-xl border border-sand/30 p-5"
                    >
                      <div className="flex gap-1 mb-2">
                        {Array.from({ length: review.rating }).map((_, j) => (
                          <Star key={j} className="h-4 w-4 fill-gold text-gold" />
                        ))}
                      </div>
                      <p className="text-dark/80 text-sm leading-relaxed mb-3">
                        &ldquo;{review.content}&rdquo;
                      </p>
                      <p className="text-sm font-semibold text-forest">{review.customerName}</p>
                      {review.country && (
                        <p className="text-xs text-dark/50">{review.country}</p>
                      )}
                    </div>
                  ))}
                </StaggerChildren>
              </FadeIn>
            )}

            {/* FAQs */}
            {pkg.faqs.length > 0 && (
              <FadeIn>
                <h2 className="heading-md text-forest mb-6">Frequently Asked Questions</h2>
                <div className="space-y-3">
                  {pkg.faqs.map((faq) => (
                    <details
                      key={faq.id}
                      className="bg-cream rounded-xl border border-sand/30 overflow-hidden"
                    >
                      <summary className="p-4 font-semibold text-forest cursor-pointer list-none">
                        {faq.question}
                      </summary>
                      <p className="px-4 pb-4 text-sm text-dark/70 leading-relaxed">
                        {faq.answer}
                      </p>
                    </details>
                  ))}
                </div>
              </FadeIn>
            )}
          </div>

          {/* Booking Sidebar */}
          <div className="lg:col-span-1">
            <FadeIn direction="left" className="sticky top-36">
              <div className="bg-white rounded-2xl border border-sand/30 p-6 shadow-sm">
                <div className="mb-6">
                  <p className="text-sm text-dark/50 mb-1">Starting from</p>
                  <p className="text-3xl font-bold text-forest">
                    {formatPrice(Number(pkg.discountedPrice || pkg.price))}
                    <span className="text-sm font-normal text-dark/50"> / person</span>
                  </p>
                </div>
                <BookingForm
                  packageId={pkg.id}
                  packageTitle={pkg.title}
                  price={Number(pkg.discountedPrice || pkg.price)}
                />
              </div>
            </FadeIn>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}
