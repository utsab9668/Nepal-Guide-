import Image from "next/image";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageHero from "@/components/animations/PageHero";
import FadeIn from "@/components/animations/FadeIn";
import ImageReveal from "@/components/animations/ImageReveal";

export const metadata = {
  title: "Gallery",
  description: "Photos from our treks, expeditions, and tours across Nepal's Himalayan regions.",
};

const photos = [
  { src: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800", alt: "Everest Base Camp trek" },
  { src: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800", alt: "Mountain summit" },
  { src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800", alt: "Himalayan landscape" },
  { src: "https://images.unsplash.com/photo-1573165706638-5e37e02c8d20?w=800", alt: "Local village" },
  { src: "https://images.unsplash.com/photo-1575728252059-db39e3f98f27?w=800", alt: "High altitude camp" },
  { src: "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=800", alt: "Kathmandu temple" },
  { src: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800", alt: "Trekking trail" },
  { src: "https://images.unsplash.com/photo-1565073182887-6bcefbe225b1?w=800", alt: "Annapurna range" },
  { src: "https://images.unsplash.com/photo-1529444433747-6e63fd64b7c5?w=800", alt: "Sunrise over peaks" },
];

export default function GalleryPage() {
  return (
    <>
      <Navbar />

      <section className="relative h-[50vh] min-h-[340px] flex items-end overflow-hidden mt-[88px]">
        <Image
          src="https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=1600"
          alt="Gallery"
          fill
          className="object-cover scale-105"
          priority
        />
        <div className="absolute inset-0 bg-forest/65" />
        <PageHero className="relative container-custom pb-12">
          <p data-hero className="text-gold text-xs uppercase tracking-[0.3em] mb-2 opacity-0">
            Nepal Through Our Lens
          </p>
          <h1 data-hero className="heading-lg text-white mb-3 opacity-0">
            Gallery
          </h1>
          <p data-hero className="text-white/80 max-w-xl opacity-0">
            A glimpse of the landscapes, cultures, and adventures that await you in Nepal.
          </p>
        </PageHero>
      </section>

      <section className="section-padding bg-cream">
        <div className="container-custom">
          <FadeIn className="text-center mb-12">
            <p className="text-gold text-sm uppercase tracking-widest mb-2">Moments</p>
            <h2 className="heading-md text-forest">From the Field</h2>
          </FadeIn>

          <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
            {photos.map((photo, i) => (
              <ImageReveal
                key={i}
                className="break-inside-avoid rounded-xl overflow-hidden"
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  width={800}
                  height={600}
                  className="w-full h-auto object-cover hover:scale-105 transition-transform duration-700"
                />
              </ImageReveal>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}
