import Image from "next/image";
import Link from "next/link";
import { Mountain, Shield, Users, Compass } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageHero from "@/components/animations/PageHero";
import FadeIn from "@/components/animations/FadeIn";
import StaggerChildren from "@/components/animations/StaggerChildren";
import ImageReveal from "@/components/animations/ImageReveal";
import CountUp from "@/components/animations/CountUp";

export const metadata = {
  title: "About Us",
  description:
    "Learn about Nepal Guide Treks & Expedition (P) Ltd. — our story, our mission, and the team behind your Himalayan adventure.",
};

const stats = [
  { value: "15+", label: "Years of Experience" },
  { value: "10000+", label: "Happy Adventurers" },
  { value: "50+", label: "Countries Represented" },
  { value: "100%", label: "Safety Record" },
];

export default function AboutPage() {
  return (
    <>
      <Navbar />

      {/* Hero */}
      <section className="relative h-[50vh] min-h-[340px] flex items-end overflow-hidden mt-[88px]">
        <Image
          src="https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=1600"
          alt="About Nepal Guide"
          fill
          className="object-cover scale-105"
          priority
        />
        <div className="absolute inset-0 bg-forest/60" />
        <PageHero className="relative container-custom pb-12">
          <p data-hero className="text-gold text-xs uppercase tracking-[0.3em] mb-2 opacity-0">
            Our Story
          </p>
          <h1 data-hero className="heading-lg text-white mb-3 opacity-0">
            About Us
          </h1>
          <p data-hero className="text-white/80 max-w-xl opacity-0">
            Sharing the Himalayas with the world since 2008.
          </p>
        </PageHero>
      </section>

      {/* Story */}
      <section className="section-padding bg-cream">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <FadeIn direction="right">
              <p className="text-gold text-sm uppercase tracking-widest mb-2">Our Story</p>
              <h2 className="heading-md text-forest mb-6">Born in the Mountains</h2>
              <div className="space-y-4 text-dark/80 leading-relaxed">
                <p>
                  Nepal Guide Treks &amp; Expedition (P) Ltd. was founded in 2008 by a group of passionate
                  Nepali mountaineers who wanted to share the unparalleled beauty of the
                  Himalayas with adventurers from around the world.
                </p>
                <p>
                  What started as a small trekking operation in Kathmandu has grown into one
                  of Nepal&apos;s most trusted adventure travel companies, with over 10,000
                  happy trekkers and climbers served across more than 50 countries.
                </p>
                <p>
                  Every itinerary we craft draws on deep local knowledge, decades of Himalayan
                  experience, and a genuine commitment to responsible tourism that benefits the
                  communities and landscapes we work in.
                </p>
              </div>
            </FadeIn>
            <FadeIn direction="left" delay={0.15}>
              <ImageReveal className="relative aspect-square rounded-2xl overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1573165706638-5e37e02c8d20?w=800"
                  alt="Nepal Guide team"
                  fill
                  className="object-cover"
                />
              </ImageReveal>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <FadeIn className="text-center mb-12">
            <p className="text-gold text-sm uppercase tracking-widest mb-2">What Drives Us</p>
            <h2 className="heading-md text-forest">Our Values</h2>
          </FadeIn>
          <StaggerChildren className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Users,
                title: "Local Expertise",
                desc: "Born and bred in Nepal, our guides bring unmatched local knowledge.",
              },
              {
                icon: Shield,
                title: "Safety First",
                desc: "Rigorous safety protocols, trained staff, and 24/7 emergency support.",
              },
              {
                icon: Compass,
                title: "Personalization",
                desc: "Every trip is tailored to your fitness level, interests, and timeline.",
              },
              {
                icon: Mountain,
                title: "Sustainability",
                desc: "We actively support local communities and minimize our environmental footprint.",
              },
            ].map((item) => (
              <div key={item.title} className="text-center">
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-forest/10 text-forest mb-4">
                  <item.icon className="h-6 w-6" />
                </div>
                <h3 className="font-heading text-lg font-semibold text-forest mb-2">
                  {item.title}
                </h3>
                <p className="text-dark/70 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </StaggerChildren>
        </div>
      </section>

      {/* Stats with CountUp */}
      <section className="section-padding bg-forest text-white">
        <div className="container-custom">
          <StaggerChildren className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {stats.map((stat) => (
              <div key={stat.label}>
                <p className="font-heading text-4xl font-bold text-gold mb-2">
                  <CountUp value={stat.value} />
                </p>
                <p className="text-white/70 text-sm">{stat.label}</p>
              </div>
            ))}
          </StaggerChildren>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-cream text-center">
        <div className="container-custom max-w-2xl mx-auto">
          <FadeIn>
            <h2 className="heading-md text-forest mb-4">Ready to Explore Nepal?</h2>
            <p className="text-dark/70 mb-8">
              Get in touch with our team and start planning your Himalayan adventure today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/trekking" className="btn-primary">Browse Packages</Link>
              <Link href="/contact-us" className="btn-secondary">Contact Us</Link>
            </div>
          </FadeIn>
        </div>
      </section>
      <Footer />
    </>
  );
}
