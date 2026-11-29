"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/** Replaces the first hero image on any public page when the admin uploaded one. */
export default function CmsHeroSwap() {
  const pathname = usePathname();

  useEffect(() => {
    if (!pathname || pathname.startsWith("/admin")) return;
    let cancelled = false;

    (async () => {
      try {
        const res = await fetch(`/api/page-content?slug=${encodeURIComponent(pathname)}`);
        const data = await res.json();
        if (cancelled || !data?.heroImage) return;

        const section = document.querySelector("section.relative");
        const img = section?.querySelector("img");
        if (img) {
          img.src = data.heroImage;
          img.srcset = "";
        }

        if (data.heading) {
          const h1 = section?.querySelector("h1");
          if (h1) h1.textContent = data.heading;
        }
        if (data.subheading) {
          const ps = section?.querySelectorAll("p");
          const last = ps && ps.length ? ps[ps.length - 1] : null;
          if (last) last.textContent = data.subheading;
        }
      } catch {
        /* ignore */
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [pathname]);

  return null;
}
