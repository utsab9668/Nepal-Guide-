import Image from "next/image";
import { prisma } from "@/lib/db";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageHero from "@/components/animations/PageHero";
import FadeIn from "@/components/animations/FadeIn";
import StaggerChildren from "@/components/animations/StaggerChildren";

export const dynamic = "force-dynamic";
export const metadata = {
  title: "Our Team",
  description: "Meet the passionate team behind Nepal Guide Treks & Expedition (P) Ltd..",
};

export default async function OurTeamPage() {
  const members = await prisma.teamMember
    .findMany({ where: { isVisible: true }, orderBy: { sortOrder: "asc" } })
    .catch(() => []);

  return (
    <>
      <Navbar />

      <section className="relative h-[50vh] min-h-[340px] flex items-end overflow-hidden mt-[88px]">
        <Image
          src="https://images.unsplash.com/photo-1573165706638-5e37e02c8d20?w=1600"
          alt="Our team"
          fill
          className="object-cover scale-105"
          priority
        />
        <div className="absolute inset-0 bg-forest/60" />
        <PageHero className="relative container-custom pb-12">
          <p data-hero className="text-gold text-xs uppercase tracking-[0.3em] mb-2 opacity-0">
            The People
          </p>
          <h1 data-hero className="heading-lg text-white mb-3 opacity-0">
            Our Team
          </h1>
          <p data-hero className="text-white/80 max-w-xl opacity-0">
            Dedicated professionals who live and breathe the Himalayas.
          </p>
        </PageHero>
      </section>

      <section className="section-padding">
        <div className="container-custom">
          <FadeIn className="text-center mb-12">
            <p className="text-gold text-sm uppercase tracking-widest mb-2">Who We Are</p>
            <h2 className="heading-md text-forest">Meet the Team</h2>
          </FadeIn>

          {members.length > 0 ? (
            <StaggerChildren className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {members.map((member) => (
                <div key={member.id} className="text-center">
                  <div className="relative w-32 h-32 mx-auto mb-4 rounded-full overflow-hidden bg-sand/40">
                    <Image
                      src={
                        member.photo ||
                        "https://images.unsplash.com/photo-1573165706638-5e37e02c8d20?w=400"
                      }
                      alt={member.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <h3 className="font-heading text-lg font-semibold text-forest">
                    {member.name}
                  </h3>
                  <p className="text-gold text-sm mb-2">{member.position}</p>
                  {member.bio && (
                    <p className="text-xs text-dark/60 line-clamp-3">{member.bio}</p>
                  )}
                </div>
              ))}
            </StaggerChildren>
          ) : (
            <FadeIn className="text-center py-20">
              <p className="text-dark/50">Team profiles coming soon.</p>
            </FadeIn>
          )}
        </div>
      </section>
      <Footer />
    </>
  );
}
