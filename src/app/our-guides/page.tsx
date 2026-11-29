import Image from "next/image";
import Link from "next/link";
import { prisma } from "@/lib/db";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageHero from "@/components/animations/PageHero";
import FadeIn from "@/components/animations/FadeIn";
import StaggerChildren from "@/components/animations/StaggerChildren";

export const dynamic = "force-dynamic";
export const metadata = {
  title: "Our Guides",
  description:
    "Meet our IFMGA-certified, experienced Himalayan guides who will lead you safely to your summit.",
};

export default async function GuidesPage() {
  const guides = await prisma.teamMember
    .findMany({ where: { isVisible: true }, orderBy: { sortOrder: "asc" } })
    .catch(() => []);

  return (
    <>
      <Navbar />

      <section className="relative h-[50vh] min-h-[340px] flex items-end overflow-hidden mt-[88px]">
        <Image
          src="https://images.unsplash.com/photo-1575728252059-db39e3f98f27?w=1600"
          alt="Our guides"
          fill
          className="object-cover scale-105"
          priority
        />
        <div className="absolute inset-0 bg-forest/60" />
        <PageHero className="relative container-custom pb-12">
          <p data-hero className="text-gold text-xs uppercase tracking-[0.3em] mb-2 opacity-0">
            Expert Leadership
          </p>
          <h1 data-hero className="heading-lg text-white mb-3 opacity-0">
            Our Guides
          </h1>
          <p data-hero className="text-white/80 max-w-xl opacity-0">
            IFMGA-certified, deeply experienced, and completely committed to your safety and
            enjoyment.
          </p>
        </PageHero>
      </section>

      <section className="section-padding">
        <div className="container-custom">
          <FadeIn className="text-center mb-12">
            <p className="text-gold text-sm uppercase tracking-widest mb-2">Our Guides</p>
            <h2 className="heading-md text-forest">Your Leaders on the Trail</h2>
          </FadeIn>

          {guides.length > 0 ? (
            <StaggerChildren className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {guides.map((guide) => (
                <div
                  key={guide.id}
                  className="bg-white rounded-2xl border border-sand/30 p-6 text-center card-hover"
                >
                  <div className="relative w-28 h-28 mx-auto mb-4 rounded-full overflow-hidden bg-sand/40">
                    <Image
                      src={
                        guide.photo ||
                        "https://images.unsplash.com/photo-1575728252059-db39e3f98f27?w=300"
                      }
                      alt={guide.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <h3 className="font-heading text-lg font-semibold text-forest mb-1">
                    {guide.name}
                  </h3>
                  <p className="text-gold text-sm mb-3">{guide.position}</p>
                  {guide.experience && (
                    <p className="text-xs text-dark/60 mb-2">{guide.experience}</p>
                  )}
                  {guide.languages.length > 0 && (
                    <p className="text-xs text-dark/50">
                      Languages: {guide.languages.join(", ")}
                    </p>
                  )}
                </div>
              ))}
            </StaggerChildren>
          ) : (
            <FadeIn className="text-center py-20">
              <p className="text-dark/50">Guide profiles coming soon.</p>
            </FadeIn>
          )}
        </div>
      </section>

      <section className="section-padding bg-forest text-white text-center">
        <div className="container-custom max-w-2xl mx-auto">
          <FadeIn>
            <h2 className="heading-md mb-4">Trek with the Best</h2>
            <p className="text-white/70 mb-8">
              Our guides average 10+ years of Himalayan experience. Book your trip today.
            </p>
            <Link href="/contact-us" className="btn-gold">
              Plan Your Adventure
            </Link>
          </FadeIn>
        </div>
      </section>
      <Footer />
    </>
  );
}
