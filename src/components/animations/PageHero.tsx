"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

interface PageHeroProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Wraps the text overlay of an inner-page hero banner.
 * Animates label → heading → subtext with a stagger on mount.
 */
export default function PageHero({ children, className = "" }: PageHeroProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.set(el.querySelectorAll("[data-hero]"), { opacity: 1, y: 0 });
      return;
    }

    const tl = gsap.timeline({ delay: 0.15 });
    tl.fromTo(
      el.querySelectorAll("[data-hero]"),
      { opacity: 0, y: 28 },
      { opacity: 1, y: 0, duration: 0.8, stagger: 0.12, ease: "power3.out" }
    );

    return () => { tl.kill(); };
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
