"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown, LogIn, LogOut } from "lucide-react";
import { useSession, signOut } from "next-auth/react";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface NavChild {
  href: string;
  label: string;
}

interface NavLink {
  href: string;
  label: string;
  children?: NavChild[];
}

interface Props {
  peakClimbingLinks: NavChild[];
  expeditionLinks: NavChild[];
}

export default function NavbarClient({
  peakClimbingLinks,
  expeditionLinks,
}: Props) {
  const { data: session, status } = useSession();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const pathname = usePathname();

  const navLinks: NavLink[] = [
    { href: "/", label: "Home" },
    {
      href: "/destinations",
      label: "Destinations",
      children: [
        { href: "/destinations", label: "All Destinations" },
        { href: "/destinations/nepal", label: "Nepal" },
        { href: "/destinations/everest-region", label: "Everest Region" },
        { href: "/destinations/annapurna-region", label: "Annapurna Region" },
        { href: "/destinations/langtang-region", label: "Langtang Region" },
        { href: "/destinations/manaslu-region", label: "Manaslu Region" },
        { href: "/destinations/dolpo", label: "Dolpo" },
        { href: "/destinations/bhutan", label: "Bhutan" },
        { href: "/destinations/india", label: "India" },
        { href: "/destinations/tibet", label: "Tibet" },
      ],
    },
    {
      href: "/trekking",
      label: "Trekking",
      children: [
        { href: "/trekking", label: "All Trekking" },
        { href: "/trekking/everest-region", label: "Everest Region" },
        { href: "/trekking/annapurna-region", label: "Annapurna Region" },
        { href: "/trekking/manaslu-region", label: "Manaslu Region" },
        { href: "/trekking/langtang-region", label: "Langtang Region" },
        { href: "/trekking/rolwaling-region", label: "Rolwaling Region" },
        { href: "/trekking/festivals", label: "Festival Treks" },
        { href: "/trekking/high-passes", label: "High Passes" },
        { href: "/trekking/open-routes", label: "Open Routes" },
      ],
    },
    {
      href: "/peak-climbing",
      label: "Peak Climbing",
      children: [
        { href: "/peak-climbing", label: "All Peak Climbing" },
        { href: "/peak-climbing/everest-region", label: "Everest Region" },
        { href: "/peak-climbing/annapurna-region", label: "Annapurna Region" },
        { href: "/peak-climbing/dhaulagiri-region", label: "Dhaulagiri Region" },
        { href: "/peak-climbing/manaslu-region", label: "Manaslu Region" },
        { href: "/peak-climbing/langtang-region", label: "Langtang Region" },
        { href: "/peak-climbing/rolwaling-region", label: "Rolwaling Region" },
        ...peakClimbingLinks,
      ],
    },
    {
      href: "/expeditions",
      label: "Expeditions",
      children: [
        { href: "/expeditions", label: "All Expeditions" },
        ...expeditionLinks,
      ],
    },
    {
      href: "/tours",
      label: "Tours",
      children: [
        { href: "/tours", label: "All Tours" },
        { href: "/tours/nepal-tours", label: "Nepal Tours" },
        { href: "/tours/photography", label: "Photography Tours" },
        { href: "/tours/helicopter", label: "Helicopter Tours" },
        { href: "/tours/heritage", label: "Heritage Tours" },
        { href: "/tours/day-tours", label: "Day Tours" },
        { href: "/tours/jungle-safari", label: "Jungle Safari" },
        { href: "/tours/mountain-biking", label: "Mountain Biking" },
      ],
    },
    {
      href: "/about-us",
      label: "Company",
      children: [
        { href: "/about-us", label: "About Us" },
        { href: "/our-team", label: "Our Team" },
        { href: "/our-guides", label: "Our Guides" },
        { href: "/why-choose-us", label: "Why Choose Us" },
        { href: "/gallery", label: "Gallery" },
      ],
    },
    { href: "/blog", label: "Blog" },
    { href: "/contact-us", label: "Contact" },
  ];

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target.closest("[data-nav-dropdown]")) setOpenDropdown(null);
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-sand/40",
        isScrolled
          ? "bg-white shadow-md py-1"
          : "bg-white/95 backdrop-blur-sm py-1"
      )}
    >
      <div className="container-custom flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center shrink-0">
          <Image
            src="/images/nepal-guide-logo-high-resolution.png"
            alt="Nepal Guide Treks & Expedition (P) Ltd."
            width={260}
            height={96}
            className="h-20 w-auto"
            priority
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-0.5">
          {navLinks.map((link) => (
            <div
              key={link.label}
              className="relative"
              data-nav-dropdown
              onMouseEnter={() => link.children && setOpenDropdown(link.label)}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <Link
                href={link.href}
                className={cn(
                  "flex items-center gap-1 px-2.5 py-2 text-[13px] font-medium text-dark/80 hover:text-forest transition-colors rounded",
                  (pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href))) &&
                    "text-forest font-semibold"
                )}
              >
                {link.label}
                {link.children && <ChevronDown className="h-3 w-3 opacity-70" />}
              </Link>

              {link.children && openDropdown === link.label && (
                <div className="absolute top-full left-0 pt-1 w-60">
                  <div className="rounded-lg bg-white py-1.5 shadow-xl ring-1 ring-black/5">
                    {link.children.map((child) => (
                      <Link
                        key={child.href + child.label}
                        href={child.href}
                        className="block px-4 py-2.5 text-sm text-dark hover:bg-cream hover:text-forest transition-colors"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </nav>

        {/* CTA + Auth */}
        <div className="hidden lg:flex items-center gap-3 shrink-0">
          {status === "authenticated" ? (
            <div className="flex items-center gap-3">
              <span className="text-dark/70 text-sm truncate max-w-[130px]">
                {session.user.name || session.user.email}
              </span>
              <button
                onClick={() => signOut({ callbackUrl: "/" })}
                className="flex items-center gap-1.5 text-sm text-dark/70 hover:text-forest transition-colors"
              >
                <LogOut className="h-4 w-4" />
                Sign Out
              </button>
            </div>
          ) : (
            <>
              <Link
                href={`/login?callbackUrl=${encodeURIComponent(pathname)}`}
                className="flex items-center gap-1.5 text-sm text-dark/70 hover:text-forest transition-colors"
              >
                <LogIn className="h-4 w-4" />
                Sign In
              </Link>
              <Link href="/contact-us" className="btn-gold text-sm py-2.5 px-5">
                Book Your Trip
              </Link>
            </>
          )}
        </div>

        {/* Mobile Toggle */}
        <button
          className="lg:hidden text-forest p-2"
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          aria-label="Toggle menu"
        >
          {isMobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-white shadow-xl max-h-[80vh] overflow-y-auto border-t border-sand/30">
          <nav className="container-custom py-4 flex flex-col">
            {navLinks.map((link) => (
              <div key={link.label} className="border-b border-sand/20 last:border-0">
                <Link href={link.href} className="block px-3 py-3 text-dark font-medium hover:text-forest transition-colors">
                  {link.label}
                </Link>
                {link.children && link.children.length > 1 && (
                  <div className="pl-4 pb-2">
                    {link.children.slice(1).map((child) => (
                      <Link
                        key={child.href + child.label}
                        href={child.href}
                        className="block px-3 py-2 text-sm text-dark/60 hover:text-forest transition-colors"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <Link href="/contact-us" className="btn-gold mt-4 text-center">
              Book Your Trip
            </Link>
            <div className="mt-4 pt-4 border-t border-sand/20">
              {status === "authenticated" ? (
                <div className="space-y-2">
                  <p className="text-xs text-dark/40 px-3">
                    Signed in as {session.user.name || session.user.email}
                  </p>
                  <button
                    onClick={() => signOut({ callbackUrl: "/" })}
                    className="flex items-center gap-2 px-3 py-2.5 w-full text-sm text-dark/70 hover:text-forest transition-colors"
                  >
                    <LogOut className="h-4 w-4" />
                    Sign Out
                  </button>
                </div>
              ) : (
                <Link
                  href="/login"
                  className="flex items-center gap-2 px-3 py-2.5 text-sm text-dark/70 hover:text-forest transition-colors"
                >
                  <LogIn className="h-4 w-4" />
                  Sign In / Register
                </Link>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
