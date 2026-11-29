import Link from "next/link";
import { Mountain } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export default function NotFound() {
  return (
    <>
      <Navbar />
      <section className="min-h-[70vh] flex items-center justify-center bg-cream">
        <div className="text-center px-4">
          <Mountain className="h-20 w-20 text-gold mx-auto mb-6 opacity-60" />
          <h1 className="font-heading text-6xl font-bold text-forest mb-4">404</h1>
          <h2 className="heading-md text-forest mb-4">Page Not Found</h2>
          <p className="text-dark/60 max-w-md mx-auto mb-8">
            Looks like this trail doesn&apos;t exist. Let&apos;s get you back on the right path.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/" className="btn-primary">
              Go Home
            </Link>
            <Link href="/trekking" className="btn-secondary">
              Explore Packages
            </Link>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}
