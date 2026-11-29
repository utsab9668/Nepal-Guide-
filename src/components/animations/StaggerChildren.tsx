"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface StaggerChildrenProps {
  children: React.ReactNode;
  className?: string;
  /** Extra delay before the stagger begins (seconds) */
  delay?: number;
  /** Stagger interval between each child (seconds) */
  stagger?: number;
  /** Animation direction */
  direction?: "up" | "left" | "none";
}

/**
 * Wraps a grid or list container. Each direct child fades + slides in
 * with a stagger when the container scrolls into view.
 */
export default function StaggerChildren({
  children,
  className = "",
  delay = 0,
  stagger = 0.1,
  direction = "up",
}: StaggerChildrenProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.set(el.children, { opacity: 1, y: 0, x: 0 });
      return;
    }

    const fromVars: gsap.TweenVars = { opacity: 0 };
    if (direction === "up") fromVars.y = 40;
    if (direction === "left") fromVars.x = 30;

    gsap.fromTo(
      el.children,
      fromVars,
      {
        opacity: 1,
        y: 0,
        x: 0,
        duration: 0.7,
        stagger,
        delay,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 82%",
          toggleActions: "play none none none",
        },
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach((t) => {
        if (t.trigger === el) t.kill();
      });
    };
  }, [delay, stagger, direction]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
