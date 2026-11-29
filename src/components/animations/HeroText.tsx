"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

interface HeroTextProps {
  label?: string;
  title: string;
  description?: string;
  children?: React.ReactNode;
}

export default function HeroText({
  label,
  title,
  description,
  children,
}: HeroTextProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const fallbackTimer = window.setTimeout(() => {
      gsap.set(container.querySelectorAll("[data-anim]"), { opacity: 1, y: 0 });
    }, 2000);

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      gsap.set(container.querySelectorAll("[data-anim]"), { opacity: 1, y: 0 });
      window.clearTimeout(fallbackTimer);
      return;
    }

    const tl = gsap.timeline({ delay: 0.3 });

    const elements = container.querySelectorAll("[data-anim]");
    tl.fromTo(
      elements,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.9,
        stagger: 0.15,
        ease: "power3.out",
      }
    );

    return () => {
      window.clearTimeout(fallbackTimer);
      tl.kill();
    };
  }, []);

  return (
    <div ref={containerRef} className="relative z-10 container-custom text-center text-white pt-20">
      {label && (
        <p data-anim className="text-gold text-sm uppercase tracking-[0.3em] mb-4 font-medium opacity-0">
          {label}
        </p>
      )}
      <h1 data-anim className="heading-xl mb-6 max-w-4xl mx-auto opacity-0">
        {title}
      </h1>
      {description && (
        <p data-anim className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-10 leading-relaxed opacity-0">
          {description}
        </p>
      )}
      {children && (
        <div data-anim className="opacity-0">
          {children}
        </div>
      )}
    </div>
  );
}
