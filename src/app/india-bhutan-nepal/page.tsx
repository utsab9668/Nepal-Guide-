import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageHero from "@/components/animations/PageHero";
import FadeIn from "@/components/animations/FadeIn";
import StaggerChildren from "@/components/animations/StaggerChildren";
import ImageReveal from "@/components/animations/ImageReveal";

export const metadata = {
  title: "India, Bhutan & Nepal Tours",
  description:
    "Three Himalayan nations in one seamless journey — the temples of India, the Tiger's Nest of Bhutan, and the mountains of Nepal.",
};

const highlights = [
  {
    country: "India",
    image: "https://images.unsplash.com/photo-1575728252059-db39e3f98f27?w=800",
    items: [
      "Golden Triangle (Delhi · Agra · Jaipur)",
      "Taj Mahal at sunrise",
      "Varanasi & the sacred Ganges",
      "Ladakh high-altitude desert",
      "Sikkim & Kangchenjunga views",
    ],
  },
  {
    country: "Bhutan",
    image: "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=800",
    items: [
      "Paro Taktsang — Tiger's Nest monastery",
      "Thimphu Tashichho Dzong",
      "Punakha Valley & fortress",
      "Bumthang sacred temples",
      "Bhutan Highland Trek",
    ],
  },
  {
    country: "Nepal",
    image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800",
    items: [
      "Kathmandu UNESCO World Heritage sites",
      "Everest or Annapurna trekking",
      "Pokhara lake city",
      "Chitwan jungle safari",
      "Lumbini — birthplace of Buddha",
    ],
  },
];

const tours = [
  {
    title: "India, Bhutan & Nepal — Classic 20 Days",
    route: "Delhi → Agra → Paro → Thimphu → Kathmandu → Pokhara",
    description: "The most popular three-country tour. The Golden Triangle of India, all of Bhutan's major highlights, and Nepal's Kathmandu & Pokhara.",
    duration: "20 Days",
    image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800",
    badge: "Best Seller",
  },
  {
    title: "Himalayan Heritage — 25 Days",
    route: "Varanasi → Lumbini → Kathmandu → EBC Trek → Paro → Thimphu → Delhi",
    description: "A profound cultural and trekking journey. Walk to Everest Base Camp, visit the birthplace of Buddha, and witness Bhutan's ancient monastery culture.",
    duration: "25 Days",
    image: "https://images.unsplash.com/photo-1565073182887-6bcefbe225b1?w=800",
    badge: "Recommended",
  },
  {
    title: "Bhutan & Nepal Trek Combo — 18 Days",
    route: "Kathmandu → EBC or ABC Trek → Paro → Thimphu → Punakha",
    description: "Combine the world's greatest trek with Bhutan's most scenic valley circuit. Perfect for active travellers who want culture and mountains.",
    duration: "18 Days",
    image: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800",
  },
  {
    title: "Quick Three Countries — 14 Days",
    route: "Delhi → Jaipur → Kathmandu → Paro → Thimphu",
    description: "An express introduction to all three nations — Rajasthan's grandeur, Nepal's Himalayan culture, and Bhutan's serene valleys.",
    duration: "14 Days",
    image: "https://images.unsplash.com/photo-1573165706638-5e37e02c8d20?w=800",
  },
];

export default function IndiaBhutanNepalPage() {
  return (
    <>
      <Navbar />

      <section className="relative h-[55vh] min-h-[380px] flex items-end overflow-hidden mt-[88px]">
        <Image
          src="https://images.unsplash.com/photo-1565073182887-6bcefbe225b1?w=1600"
          alt="India Bhutan Nepal tour"
          fill
          className="object-cover scale-105"
          priority
        />
        <div className="absolute inset-0 bg-forest/65" />
        <PageHero className="relative container-custom pb-14">
          <p data-hero className="text-gold text-xs uppercase tracking-[0.3em] mb-2 opacity-0">
            Three Nations
          </p>
          <h1 data-hero className="heading-lg text-white mb-3 opacity-0">
            India · Bhutan · Nepal
          </h1>
          <p data-hero className="text-white/80 max-w-2xl opacity-0">
            Three of the world's most extraordinary countries, combined into a single seamless
            Himalayan adventure.
          </p>
        </PageHero>
      </section>

      {/* Country highlights */}
      <section className="section-padding bg-cream">
        <div className="container-custom">
          <FadeIn className="text-center mb-12">
            <p className="text-gold text-sm uppercase tracking-widest mb-2">What Awaits</p>
            <h2 className="heading-md text-forest">Highlights by Country</h2>
          </FadeIn>
          <StaggerChildren className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {highlights.map((h) => (
              <div key={h.country} className="bg-white rounded-2xl overflow-hidden border border-sand/30">
                <ImageReveal className="relative aspect-video overflow-hidden">
                  <Image src={h.image} alt={h.country} fill className="object-cover" />
                  <div className="absolute inset-0 bg-forest/30" />
                  <h3 className="absolute bottom-4 left-5 font-heading text-2xl font-bold text-white">
                    {h.country}
                  </h3>
                </ImageReveal>
                <div className="p-5">
                  <ul className="space-y-2">
                    {h.items.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-dark/70">
                        <span className="w-1.5 h-1.5 rounded-full bg-gold mt-1.5 shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </StaggerChildren>
        </div>
      </section>

      {/* Tour packages */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <FadeIn className="text-center mb-12">
            <p className="text-gold text-sm uppercase tracking-widest mb-2">Our Tours</p>
            <h2 className="heading-md text-forest">Ready-Made Itineraries</h2>
          </FadeIn>
          <StaggerChildren className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {tours.map((tour) => (
              <div key={tour.title} className="bg-cream rounded-2xl overflow-hidden border border-sand/30 card-hover">
                <div className="relative aspect-[16/8] overflow-hidden">
                  <Image src={tour.image} alt={tour.title} fill className="object-cover transition-transform duration-500 hover:scale-105" />
                  {tour.badge && (
                    <span className="absolute top-3 left-3 bg-gold text-white text-[10px] font-semibold uppercase px-3 py-1 rounded-full">
                      {tour.badge}
                    </span>
                  )}
                  <span className="absolute top-3 right-3 bg-forest/80 text-white text-xs font-medium px-3 py-1 rounded-full">
                    {tour.duration}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="font-heading text-xl font-bold text-forest mb-1">{tour.title}</h3>
                  <p className="text-xs text-gold uppercase tracking-wider mb-3">{tour.route}</p>
                  <p className="text-sm text-dark/70 leading-relaxed mb-5">{tour.description}</p>
                  <Link href="/contact-us" className="btn-primary text-sm py-2.5">
                    Enquire About This Tour
                  </Link>
                </div>
              </div>
            ))}
          </StaggerChildren>
        </div>
      </section>

      {/* Practical info */}
      <section className="section-padding bg-cream">
        <div className="container-custom">
          <FadeIn>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { title: "Visas & Permits", desc: "We arrange all visas, Bhutan visa on arrival, and any restricted area permits. Full support from start to finish." },
                { title: "Best Season", desc: "October–November and March–May are ideal for all three countries. Bhutan's festivals add an extra dimension in spring and autumn." },
                { title: "Getting Around", desc: "Fly between countries or cross by land. We coordinate all international transfers, domestic flights, and ground transport." },
              ].map((info) => (
                <div key={info.title} className="bg-white rounded-2xl border border-sand/30 p-6">
                  <h3 className="font-heading text-lg font-semibold text-forest mb-2">{info.title}</h3>
                  <p className="text-sm text-dark/70 leading-relaxed">{info.desc}</p>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="py-16 bg-forest text-white text-center">
        <FadeIn className="container-custom max-w-xl mx-auto">
          <h2 className="font-heading text-2xl font-bold mb-3">Design Your Three-Country Journey</h2>
          <p className="text-white/70 mb-7 text-sm">
            All itineraries are fully customisable. Tell us your dates, interests, and budget
            and we&apos;ll build the perfect tour.
          </p>
          <Link href="/contact-us" className="btn-gold">
            Start Planning
          </Link>
        </FadeIn>
      </section>

      <Footer />
    </>
  );
}
