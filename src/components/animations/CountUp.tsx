"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface CountUpProps {
  /** The display string, e.g. "10,000+" — numeric prefix is extracted and animated */
  value: string;
  className?: string;
}

/**
 * Counts up to the leading numeric portion of `value` when scrolled into view.
 * Non-numeric suffixes ("+", "%", etc.) are appended as-is.
 */
export default function CountUp({ value, className = "" }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  // Extract leading digits (strip commas), keep suffix
  const numeric = parseFloat(value.replace(/,/g, ""));
  const suffix = value.replace(/^[\d,]+/, "");
  const [display, setDisplay] = useState("0" + suffix);

  useEffect(() => {
    const el = ref.current;
    if (!el || isNaN(numeric)) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDisplay(value);
      return;
    }

    const obj = { val: 0 };
    const tween = gsap.to(obj, {
      val: numeric,
      duration: 1.8,
      ease: "power2.out",
      onUpdate: () => {
        const v = Math.round(obj.val);
        setDisplay(v.toLocaleString() + suffix);
      },
      scrollTrigger: {
        trigger: el,
        start: "top 85%",
        toggleActions: "play none none none",
      },
    });

    return () => { tween.kill(); };
  }, [numeric, suffix, value]);

  return <span ref={ref} className={className}>{display}</span>;
}
