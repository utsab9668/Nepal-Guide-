import Image from "next/image";
import Link from "next/link";
import { Mountain, Shield, Users, Compass, Star, Clock, Globe, Heart } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageHero from "@/components/animations/PageHero";
import FadeIn from "@/components/animations/FadeIn";
import StaggerChildren from "@/components/animations/StaggerChildren";

export const metadata = {
  title: "Why Choose Us",
  description:
    "Discover why thousands of trekkers trust Nepal Guide Treks & Expedition (P) Ltd. for their Himalayan adventures.",
};

const reasons = [
  { icon: Users,   title: "Expert Local Guides",    desc: "All our guides are IFMGA-certified Nepali mountaineers with 10+ years of Himalayan experience and deep local knowledge." },
  { icon: Shield,  title: "Uncompromising Safety",  desc: "Every trip includes comprehensive safety protocols, first-aid certified staff, emergency evacuation plans, and full travel insurance support." },
  { icon: Compass, title: "Truly Customized Trips", desc: "No two trekkers are the same. We tailor every itinerary to your fitness, timeline, budget, and personal goals." },
  { icon: Mountain,title: "Deep Himalayan Access",  desc: "Established relationships with local teahouses, permit offices, and remote communities means access others simply can't offer." },
  { icon: Star,    title: "Proven Track Record",    desc: "Over 10,000 satisfied adventurers from 50+ countries and a near-perfect safety record since 2008." },
  { icon: Clock,   title: "24/7 Support",           desc: "Our operations team is available around the clock before, during, and after your trek for complete peace of mind." },
  { icon: Globe,   title: "Responsible Tourism",    desc: "We offset our carbon footprint, pay fair wages, and reinvest in the mountain communities that make your experience possible." },
  { icon: Heart,   title: "Passion-Led",            desc: "We are Nepali mountaineers who love what we do. That passion shows in every detail of your trip." },
];

export default function WhyChooseUsPage() {
  return (
    <>
      <Navbar />

      <section className="relative h-[50vh] min-h-[340px] flex items-end overflow-hidden mt-[88px]">
        <Image
          src="https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=1600"
          alt="Why choose Nepal Guide"
          fill
          className="object-cover scale-105"
          priority
        />
        <div className="absolute inset-0 bg-forest/65" />
        <PageHero className="relative container-custom pb-12">
          <p data-hero className="text-gold text-xs uppercase tracking-[0.3em] mb-2 opacity-0">
            Our Difference
          </p>
          <h1 data-hero className="heading-lg text-white mb-3 opacity-0">
            Why Choose Us
          </h1>
          <p data-hero className="text-white/80 max-w-xl opacity-0">
            Eight reasons why thousands of adventurers choose us every year.
          </p>
        </PageHero>
      </section>

      <section className="section-padding bg-cream">
        <div className="container-custom">
          <FadeIn className="text-center mb-12">
            <p className="text-gold text-sm uppercase tracking-widest mb-2">Our Strengths</p>
            <h2 className="heading-md text-forest">What Sets Us Apart</h2>
          </FadeIn>
          <StaggerChildren className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {reasons.map((item) => (
              <div
                key={item.title}
                className="bg-white rounded-2xl p-6 border border-sand/30 card-hover"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-forest/10 text-forest mb-4">
                  <item.icon className="h-5 w-5" />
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

      <section className="section-padding bg-forest text-white text-center">
        <div className="container-custom max-w-2xl mx-auto">
          <FadeIn>
            <h2 className="heading-md mb-4">Start Your Journey Today</h2>
            <p className="text-white/70 mb-8">
              Join thousands of satisfied adventurers who have explored the Himalayas with us.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/trekking" className="btn-gold">Explore Packages</Link>
              <Link
                href="/contact-us"
                className="btn-secondary border-white text-white hover:bg-white hover:text-forest"
              >
                Contact Our Team
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>
      <Footer />
    </>
  );
}
