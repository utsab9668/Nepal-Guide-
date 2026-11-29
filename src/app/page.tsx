import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Mountain, Shield, Users, Compass, Star, ChevronRight } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Preloader from "@/components/animations/Preloader";
import SmoothScroll from "@/components/animations/SmoothScroll";
import HeroText from "@/components/animations/HeroText";
import FadeIn from "@/components/animations/FadeIn";
import { prisma } from "@/lib/db";
import { formatPrice } from "@/lib/utils";
import { getPageContent } from "@/lib/page-content";

export const dynamic = "force-dynamic";

async function getFeaturedData() {
  try {
    const [destinations, packages, reviews] = await Promise.all([
      prisma.destination.findMany({
        where: { isPublished: true, isFeatured: true },
        take: 6,
        orderBy: { sortOrder: "asc" },
        include: { _count: { select: { packages: true } } },
      }),
      prisma.package.findMany({
        where: { isPublished: true, isFeatured: true },
        take: 6,
        include: { destination: true },
        orderBy: { createdAt: "desc" },
      }),
      prisma.review.findMany({
        where: { isApproved: true, isFeatured: true },
        take: 3,
      }),
    ]);
    return { destinations, packages, reviews };
  } catch {
    return { destinations: [], packages: [], reviews: [] };
  }
}

export default async function HomePage() {
  const [{ destinations, packages, reviews }, homeCms] = await Promise.all([
    getFeaturedData(),
    getPageContent("/"),
  ]);
  const heroImage =
    homeCms?.heroImage || "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=1920&q=80";
  const heroTitle = homeCms?.heading || "Discover the Himalayas";
  const heroDescription =
    homeCms?.subheading ||
    "Experience world-class trekking, peak climbing, and expeditions with expert local guides. Your journey to the roof of the world starts here.";

  return (
    <SmoothScroll>
      <Preloader />
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden pt-[88px]">
        <div className="absolute inset-0">
          <Image
            src={heroImage}
            alt="Himalayan mountains"
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-hero-gradient" />
        </div>

        <HeroText
          label="Premium Himalayan Adventures"
          title={heroTitle}
          description={heroDescription}
        >
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/trekking" className="btn-gold text-base px-8 py-4">
              Explore Trips
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/contact-us" className="btn-secondary border-white text-white hover:bg-white hover:text-forest text-base px-8 py-4">
              Plan Your Adventure
            </Link>
          </div>
        </HeroText>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/60">
          <span className="text-xs uppercase tracking-widest">Scroll</span>
          <div className="w-px h-12 bg-gradient-to-b from-white/60 to-transparent" />
        </div>
      </section>

      {/* Featured Destinations */}
      <section className="section-padding bg-cream">
        <div className="container-custom">
          <FadeIn className="text-center mb-12">
            <p className="text-gold text-sm uppercase tracking-widest mb-2">Explore Nepal</p>
            <h2 className="heading-lg text-forest">Featured Destinations</h2>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {destinations.length > 0 ? (
              destinations.map((dest, i) => (
                <FadeIn key={dest.id} delay={i * 0.1}>
                  <Link
                    href={`/destinations/${dest.slug}`}
                    className="group relative aspect-[4/5] rounded-2xl overflow-hidden card-hover block"
                  >
                    <Image
                      src={dest.coverImage || "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800"}
                      alt={dest.name}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-card-gradient" />
                    <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                      <h3 className="font-heading text-2xl font-bold mb-1">{dest.name}</h3>
                      <p className="text-white/70 text-sm mb-3 line-clamp-2">{dest.shortDescription}</p>
                      <div className="flex items-center justify-between text-xs text-white/60">
                        <span>{dest._count.packages} trips</span>
                        {dest.highestElevation && (
                          <span>{dest.highestElevation.toLocaleString()}m</span>
                        )}
                      </div>
                    </div>
                  </Link>
                </FadeIn>
              ))
            ) : (
              ["Everest Region", "Annapurna Region", "Langtang Region"].map((name) => (
                <div key={name} className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-forest/20 flex items-center justify-center">
                  <p className="text-forest font-heading text-xl">{name}</p>
                </div>
              ))
            )}
          </div>

          <FadeIn className="text-center mt-10">
            <Link href="/destinations" className="btn-primary">
              View All Destinations
              <ChevronRight className="h-4 w-4" />
            </Link>
          </FadeIn>
        </div>
      </section>

      {/* Featured Packages */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <FadeIn className="text-center mb-12">
            <p className="text-gold text-sm uppercase tracking-widest mb-2">Handpicked Adventures</p>
            <h2 className="heading-lg text-forest">Featured Trekking Packages</h2>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {packages.length > 0 ? (
              packages.map((pkg, i) => (
                <FadeIn key={pkg.id} delay={i * 0.1}>
                  <Link
                    href={`/packages/${pkg.slug}`}
                    className="group bg-cream rounded-2xl overflow-hidden card-hover border border-sand/30 block"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <Image
                        src={pkg.coverImage || "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800"}
                        alt={pkg.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                      {pkg.discountedPrice && (
                        <span className="absolute top-4 left-4 bg-gold text-white text-xs font-semibold px-3 py-1 rounded-full">
                          Sale
                        </span>
                      )}
                    </div>
                    <div className="p-5">
                      <p className="text-xs text-gold uppercase tracking-wider mb-1">
                        {pkg.destination?.name || pkg.category.replace("_", " ")}
                      </p>
                      <h3 className="font-heading text-lg font-semibold text-forest mb-2 group-hover:text-gold transition-colors">
                        {pkg.title}
                      </h3>
                      <div className="flex flex-wrap gap-3 text-xs text-dark/60 mb-4">
                        <span>{pkg.duration} Days</span>
                        <span>•</span>
                        <span>{pkg.difficulty}</span>
                        {pkg.maxAltitude && (
                          <>
                            <span>•</span>
                            <span>{pkg.maxAltitude.toLocaleString()}m</span>
                          </>
                        )}
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          {pkg.discountedPrice ? (
                            <div className="flex items-baseline gap-2">
                              <span className="text-lg font-bold text-forest">
                                {formatPrice(Number(pkg.discountedPrice))}
                              </span>
                              <span className="text-sm text-dark/40 line-through">
                                {formatPrice(Number(pkg.price))}
                              </span>
                            </div>
                          ) : (
                            <span className="text-lg font-bold text-forest">
                              {formatPrice(Number(pkg.price))}
                            </span>
                          )}
                          <span className="text-xs text-dark/50"> per person</span>
                        </div>
                        <span className="text-sm text-gold font-medium group-hover:underline">
                          View Details →
                        </span>
                      </div>
                    </div>
                  </Link>
                </FadeIn>
              ))
            ) : (
              <p className="col-span-3 text-center text-dark/50">
                Connect your database and run the seed to see packages.
              </p>
            )}
          </div>

          <FadeIn className="text-center mt-10">
            <Link href="/trekking" className="btn-primary">
              View All Packages
              <ChevronRight className="h-4 w-4" />
            </Link>
          </FadeIn>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding bg-forest text-white">
        <div className="container-custom">
          <FadeIn className="text-center mb-12">
            <p className="text-gold text-sm uppercase tracking-widest mb-2">Why Nepal Guide</p>
            <h2 className="heading-lg">Why Choose Us</h2>
          </FadeIn>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Users, title: "Experienced Local Guides", desc: "IFMGA certified guides with decades of Himalayan experience." },
              { icon: Shield, title: "Safety First Approach", desc: "Comprehensive safety protocols, insurance, and emergency support." },
              { icon: Compass, title: "Personalized Itineraries", desc: "Custom trips tailored to your fitness, time, and interests." },
              { icon: Mountain, title: "Responsible Tourism", desc: "Supporting local communities and protecting the environment." },
            ].map((item, i) => (
              <FadeIn key={item.title} delay={i * 0.1}>
                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-gold/20 text-gold mb-4">
                    <item.icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-heading text-lg font-semibold mb-2">{item.title}</h3>
                  <p className="text-white/70 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      {reviews.length > 0 && (
        <section className="section-padding bg-cream">
          <div className="container-custom">
            <FadeIn className="text-center mb-12">
              <p className="text-gold text-sm uppercase tracking-widest mb-2">Testimonials</p>
              <h2 className="heading-lg text-forest">What Our Clients Say</h2>
            </FadeIn>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {reviews.map((review, i) => (
                <FadeIn key={review.id} delay={i * 0.1}>
                  <div className="bg-white rounded-2xl p-6 shadow-sm border border-sand/20 h-full">
                    <div className="flex gap-1 mb-3">
                      {Array.from({ length: review.rating }).map((_, j) => (
                        <Star key={j} className="h-4 w-4 fill-gold text-gold" />
                      ))}
                    </div>
                    <p className="text-dark/80 text-sm leading-relaxed mb-4 line-clamp-4">
                      &ldquo;{review.content}&rdquo;
                    </p>
                    <div>
                      <p className="font-semibold text-forest text-sm">{review.customerName}</p>
                      <p className="text-xs text-dark/50">
                        {review.country} {review.tripName && `• ${review.tripName}`}
                      </p>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1920&q=80"
            alt="Mountains"
            fill
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-forest/80" />
        </div>
        <FadeIn className="relative z-10 container-custom text-center text-white">
          <h2 className="heading-lg mb-4">Your Himalayan Adventure Starts Here</h2>
          <p className="text-white/80 max-w-xl mx-auto mb-8">
            Ready to explore the highest mountains on Earth? Let our expert team craft your perfect journey.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/trekking" className="btn-gold px-8 py-4">
              Explore Trips
            </Link>
            <Link href="/contact-us" className="btn-secondary border-white text-white hover:bg-white hover:text-forest px-8 py-4">
              Contact Our Team
            </Link>
          </div>
        </FadeIn>
      </section>

      <Footer />
    </SmoothScroll>
  );
}
