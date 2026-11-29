import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, MapPin, Facebook, Instagram, Twitter, Youtube } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-forest-dark text-white">
      <div className="container-custom section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center mb-5">
              <Image
                src="/images/nepal-guide-logo-high-resolution.png"
                alt="Nepal Guide Treks & Expedition (P) Ltd."
                width={200}
                height={75}
                className="h-16 w-auto bg-white rounded-lg px-2 py-1"
              />
            </Link>
            <p className="text-white/70 text-sm leading-relaxed mb-6">
              Your trusted partner for premium Himalayan adventures. Expert local guides, 
              personalized itineraries, and unforgettable experiences since 2008.
            </p>
            <div className="flex gap-3">
              <a href="#" className="p-2 rounded-full bg-white/10 hover:bg-gold transition-colors">
                <Facebook className="h-4 w-4" />
              </a>
              <a href="#" className="p-2 rounded-full bg-white/10 hover:bg-gold transition-colors">
                <Instagram className="h-4 w-4" />
              </a>
              <a href="#" className="p-2 rounded-full bg-white/10 hover:bg-gold transition-colors">
                <Twitter className="h-4 w-4" />
              </a>
              <a href="#" className="p-2 rounded-full bg-white/10 hover:bg-gold transition-colors">
                <Youtube className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-lg font-semibold mb-4 text-gold">Quick Links</h4>
            <ul className="space-y-2.5 text-sm text-white/70">
              <li><Link href="/destinations" className="hover:text-gold transition-colors">Destinations</Link></li>
              <li><Link href="/trekking" className="hover:text-gold transition-colors">Trekking Packages</Link></li>
              <li><Link href="/peak-climbing" className="hover:text-gold transition-colors">Peak Climbing</Link></li>
              <li><Link href="/expeditions" className="hover:text-gold transition-colors">Expeditions</Link></li>
              <li><Link href="/tours" className="hover:text-gold transition-colors">Tours</Link></li>
              <li><Link href="/blog" className="hover:text-gold transition-colors">Travel Blog</Link></li>
            </ul>
          </div>

          {/* Popular Treks */}
          <div>
            <h4 className="font-heading text-lg font-semibold mb-4 text-gold">Popular Adventures</h4>
            <ul className="space-y-2.5 text-sm text-white/70">
              <li><Link href="/packages/everest-base-camp-trek" className="hover:text-gold transition-colors">Everest Base Camp Trek</Link></li>
              <li><Link href="/packages/annapurna-base-camp-trek" className="hover:text-gold transition-colors">Annapurna Base Camp</Link></li>
              <li><Link href="/packages/annapurna-circuit-trek" className="hover:text-gold transition-colors">Annapurna Circuit</Link></li>
              <li><Link href="/packages/island-peak-climbing" className="hover:text-gold transition-colors">Island Peak Climbing</Link></li>
              <li><Link href="/packages/mera-peak-climbing" className="hover:text-gold transition-colors">Mera Peak Climbing</Link></li>
              <li><Link href="/packages/manaslu-circuit-trek" className="hover:text-gold transition-colors">Manaslu Circuit Trek</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading text-lg font-semibold mb-4 text-gold">Contact Us</h4>
            <ul className="space-y-3 text-sm text-white/70">
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 mt-0.5 text-gold shrink-0" />
                <span>Thamel, Kathmandu, Nepal</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-gold shrink-0" />
                <a href="tel:+97714123456" className="hover:text-gold">+977-01-4512865</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-gold shrink-0" />
                <a href="mailto:info@nepalguidetreks.com" className="hover:text-gold">info@nepalguidetreks.com</a>
              </li>
            </ul>
            <div className="mt-6">
              <p className="text-xs text-white/50 mb-2">WhatsApp 24/7</p>
              <a
                href="https://wa.me/9779851029613"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white text-sm px-4 py-2 rounded-full transition-colors"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="container-custom py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-white/50">
          <p>© {new Date().getFullYear()} Nepal Guide Treks & Expedition (P) Ltd.. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy-policy" className="hover:text-gold transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-gold transition-colors">Terms & Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
