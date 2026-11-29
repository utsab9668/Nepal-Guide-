"use client";

import { useEffect, useState, useRef } from "react";
import gsap from "gsap";
import Image from "next/image";

export default function Preloader() {
  const [isLoading, setIsLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const fallbackTimer = window.setTimeout(() => {
      setIsLoading(false);
    }, 4000);

    let timeline: gsap.core.Timeline | undefined;

    try {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    // Skip heavy animation if user prefers reduced motion
    if (prefersReducedMotion) {
      setIsLoading(false);
      window.clearTimeout(fallbackTimer);
      return;
    }

    // Only show preloader on first visit in session
    let hasLoaded = false;
    try {
      hasLoaded = sessionStorage.getItem("nt-preloader-done") === "1";
    } catch {}
    if (hasLoaded) {
      setIsLoading(false);
      window.clearTimeout(fallbackTimer);
      return;
    }

    timeline = gsap.timeline({
      onComplete: () => {
        try {
          sessionStorage.setItem("nt-preloader-done", "1");
        } catch {}
        setIsLoading(false);
        window.clearTimeout(fallbackTimer);
      },
    });
    const tl = timeline;

    // Animate progress counter
    const progressObj = { value: 0 };
    tl.to(progressObj, {
      value: 100,
      duration: 1.8,
      ease: "power2.inOut",
      onUpdate: () => setProgress(Math.round(progressObj.value)),
    });

    // Logo entrance
    tl.fromTo(
      logoRef.current,
      { scale: 0.8, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.6, ease: "power3.out" },
      0
    );

    // Text fade
    tl.fromTo(
      textRef.current,
      { opacity: 0, y: 10 },
      { opacity: 1, y: 0, duration: 0.5 },
      0.3
    );

    // Curtain reveal exit
    tl.to(containerRef.current, {
      clipPath: "inset(0 0 100% 0)",
      duration: 0.8,
      ease: "power4.inOut",
      delay: 0.2,
    });
    } catch {
      setIsLoading(false);
      window.clearTimeout(fallbackTimer);
    }

    return () => {
      window.clearTimeout(fallbackTimer);
      timeline?.kill();
    };
  }, []);

  if (!isLoading) return null;

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[9999] bg-forest-dark flex flex-col items-center justify-center"
      style={{ clipPath: "inset(0 0 0% 0)" }}
    >
      <div ref={logoRef} className="flex flex-col items-center gap-3 mb-8">
        <Image
          src="/images/nepal-guide-logo-high-resolution.png"
          alt="Nepal Guide Treks & Expedition (P) Ltd."
          width={260}
          height={96}
          className="h-24 w-auto bg-white rounded-xl px-3 py-1"
          priority
        />
      </div>

      <div className="w-48 h-[2px] bg-white/10 rounded-full overflow-hidden mb-3">
        <div
          ref={progressRef}
          className="h-full bg-gold rounded-full transition-all duration-100"
          style={{ width: `${progress}%` }}
        />
      </div>

      <p ref={textRef} className="text-white/50 text-sm font-medium tabular-nums">
        {progress}%
      </p>
    </div>
  );
}
