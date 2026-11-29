import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageHero from "@/components/animations/PageHero";
import FadeIn from "@/components/animations/FadeIn";
import StaggerChildren from "@/components/animations/StaggerChildren";

export interface RegionCard {
  title: string;
  href: string;
  image: string;
  description: string;
  badge?: string;
  stats?: { label: string; value: string }[] | string;
}

interface Props {
  heroImage: string;
  heroAlt: string;
  eyebrow: string;
  heading: string;
  subheading: string;
  intro?: string;
  cards: RegionCard[];
  ctaLabel?: string;
  ctaHref?: string;
  /** From getPageContent() — override hero image */
  adminHeroImage?: string;
  /** From getPageContent() — override heading */
  adminHeading?: string;
  /** From getPageContent() — override subheading */
  adminSubheading?: string;
  /** From getPageContent() — override intro */
  adminIntro?: string;
  /** From getPageContent() — gallery images */
  adminGallery?: string[];
  /** From getPageContent() — custom extra sections */
  adminSections?: { title: string; text: string; image?: string }[];
}

export default function RegionListingPage({
  heroImage,
  heroAlt,
  eyebrow,
  heading,
  subheading,
  intro,
  cards,
  ctaLabel = "Enquire Now",
  ctaHref = "/contact-us",
  adminHeroImage,
  adminHeading,
  adminSubheading,
  adminIntro,
  adminGallery,
  adminSections,
}: Props) {
  const displayHero      = adminHeroImage  || heroImage;
  const displayHeading   = adminHeading    || heading;
  const displaySubheading = adminSubheading || subheading;
  const displayIntro     = adminIntro      || intro;

  return (
    <>
      <Navbar />

      {/* Hero */}
      <section className="relative h-[50vh] min-h-[340px] flex items-end overflow-hidden mt-[88px]">
        <Image src={displayHero} alt={heroAlt} fill className="object-cover scale-105" priority />
        <div className="absolute inset-0 bg-forest/60" />
        <PageHero className="relative container-custom pb-12">
          <p data-hero className="text-gold text-xs uppercase tracking-[0.3em] mb-2 opacity-0">
            {eyebrow}
          </p>
          <h1 data-hero className="heading-lg text-white mb-3 opacity-0">
            {displayHeading}
          </h1>
          <p data-hero className="text-white/80 max-w-xl opacity-0">
            {displaySubheading}
          </p>
        </PageHero>
      </section>

      {/* Optional intro text */}
      {displayIntro && (
        <section className="pt-14 pb-0">
          <FadeIn className="container-custom max-w-3xl">
            <p className="text-dark/70 leading-relaxed text-lg">{displayIntro}</p>
          </FadeIn>
        </section>
      )}

      {/* Cards */}
      <section className="section-padding">
        <div className="container-custom">
          <StaggerChildren className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {cards.map((card) => (
              <Link
                key={card.href + card.title}
                href={card.href}
                className="group bg-white rounded-2xl overflow-hidden border border-sand/30 card-hover"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={card.image}
                    alt={card.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width:768px) 100vw, 33vw"
                  />
                  {card.badge && (
                    <span className="absolute top-3 left-3 bg-gold text-white text-[10px] font-semibold uppercase px-2.5 py-1 rounded-full">
                      {card.badge}
                    </span>
                  )}
                </div>
                <div className="p-5">
                  <h3 className="font-heading text-lg font-semibold text-forest mb-2 group-hover:text-gold transition-colors">
                    {card.title}
                  </h3>
                  <p className="text-sm text-dark/60 leading-relaxed mb-4 line-clamp-3">
                    {card.description}
                  </p>
                  {card.stats && (
                    <div className="flex flex-wrap gap-4 pt-3 border-t border-sand/30">
                      {typeof card.stats === "string" ? (
                        <p className="text-sm text-dark/60">{card.stats}</p>
                      ) : (
                        card.stats.map((s) => (
                          <div key={s.label}>
                            <p className="text-xs text-dark/40">{s.label}</p>
                            <p className="text-sm font-semibold text-forest">{s.value}</p>
                          </div>
                        ))
                      )}
                    </div>
                  )}
                </div>
              </Link>
            ))}
          </StaggerChildren>
        </div>
      </section>

      {/* Admin custom sections */}
      {adminSections && adminSections.length > 0 && (
        <section className="section-padding bg-white">
          <div className="container-custom space-y-16">
            {adminSections.map((sec, i) => (
              <FadeIn key={i}>
                <div className={`grid grid-cols-1 ${sec.image ? "lg:grid-cols-2" : ""} gap-10 items-center`}>
                  <div>
                    <h2 className="heading-md text-forest mb-4">{sec.title}</h2>
                    <p className="text-dark/70 leading-relaxed">{sec.text}</p>
                  </div>
                  {sec.image && (
                    <div className="relative aspect-video rounded-2xl overflow-hidden">
                      <Image src={sec.image} alt={sec.title} fill className="object-cover" unoptimized />
                    </div>
                  )}
                </div>
              </FadeIn>
            ))}
          </div>
        </section>
      )}

      {/* Admin gallery */}
      {adminGallery && adminGallery.length > 0 && (
        <section className="section-padding bg-cream">
          <div className="container-custom">
            <FadeIn className="text-center mb-10">
              <p className="text-gold text-sm uppercase tracking-widest mb-2">Photo Gallery</p>
              <h2 className="heading-md text-forest">From the Field</h2>
            </FadeIn>
            <StaggerChildren className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
              {adminGallery.map((url, i) => (
                <div key={i} className="break-inside-avoid rounded-xl overflow-hidden">
                  <Image
                    src={url}
                    alt={`Gallery photo ${i + 1}`}
                    width={800}
                    height={600}
                    className="w-full h-auto object-cover hover:scale-105 transition-transform duration-700"
                    unoptimized
                  />
                </div>
              ))}
            </StaggerChildren>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="py-16 bg-forest text-white text-center">
        <FadeIn className="container-custom max-w-xl mx-auto">
          <h2 className="font-heading text-2xl font-bold mb-3">Ready to Start Planning?</h2>
          <p className="text-white/70 mb-7 text-sm">Our team is on hand to build your perfect itinerary.</p>
          <Link href={ctaHref} className="btn-gold">{ctaLabel}</Link>
        </FadeIn>
      </section>

      <Footer />
    </>
  );
}
