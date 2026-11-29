export type SitePage = {
  slug: string;
  label: string;
  group: string;
};

/** Every public page and subpage the admin can write copy and photos for. */
export const SITE_PAGES: SitePage[] = [
  { slug: "/", label: "Home", group: "Main" },
  { slug: "/about-us", label: "About Us", group: "Company" },
  { slug: "/our-team", label: "Our Team", group: "Company" },
  { slug: "/our-guides", label: "Our Guides", group: "Company" },
  { slug: "/why-choose-us", label: "Why Choose Us", group: "Company" },
  { slug: "/gallery", label: "Gallery", group: "Company" },
  { slug: "/blog", label: "Blog", group: "Main" },
  { slug: "/contact-us", label: "Contact", group: "Main" },
  { slug: "/privacy-policy", label: "Privacy Policy", group: "Legal" },
  { slug: "/terms", label: "Terms & Conditions", group: "Legal" },

  { slug: "/destinations", label: "All Destinations", group: "Destinations" },
  { slug: "/destinations/nepal", label: "Nepal", group: "Destinations" },
  { slug: "/destinations/bhutan", label: "Bhutan", group: "Destinations" },
  { slug: "/destinations/india", label: "India", group: "Destinations" },
  { slug: "/destinations/tibet", label: "Tibet", group: "Destinations" },
  { slug: "/destinations/everest-region", label: "Everest Region", group: "Destinations" },
  { slug: "/destinations/annapurna-region", label: "Annapurna Region", group: "Destinations" },
  { slug: "/destinations/langtang-region", label: "Langtang Region", group: "Destinations" },
  { slug: "/destinations/manaslu-region", label: "Manaslu Region", group: "Destinations" },
  { slug: "/destinations/dolpo", label: "Dolpo", group: "Destinations" },

  { slug: "/trekking", label: "All Trekking", group: "Trekking" },
  { slug: "/trekking/everest-region", label: "Everest Region", group: "Trekking" },
  { slug: "/trekking/annapurna-region", label: "Annapurna Region", group: "Trekking" },
  { slug: "/trekking/manaslu-region", label: "Manaslu Region", group: "Trekking" },
  { slug: "/trekking/langtang-region", label: "Langtang Region", group: "Trekking" },
  { slug: "/trekking/rolwaling-region", label: "Rolwaling Region", group: "Trekking" },
  { slug: "/trekking/high-passes", label: "High Passes", group: "Trekking" },
  { slug: "/trekking/open-routes", label: "Open Routes", group: "Trekking" },
  { slug: "/trekking/festivals", label: "Festivals", group: "Trekking" },

  { slug: "/peak-climbing", label: "All Peak Climbing", group: "Peak Climbing" },
  { slug: "/peak-climbing/everest-region", label: "Everest Region", group: "Peak Climbing" },
  { slug: "/peak-climbing/annapurna-region", label: "Annapurna Region", group: "Peak Climbing" },
  { slug: "/peak-climbing/manaslu-region", label: "Manaslu Region", group: "Peak Climbing" },
  { slug: "/peak-climbing/langtang-region", label: "Langtang Region", group: "Peak Climbing" },
  { slug: "/peak-climbing/rolwaling-region", label: "Rolwaling Region", group: "Peak Climbing" },
  { slug: "/peak-climbing/dhaulagiri-region", label: "Dhaulagiri Region", group: "Peak Climbing" },

  { slug: "/expeditions", label: "All Expeditions", group: "Expeditions" },

  { slug: "/tours", label: "All Tours", group: "Tours" },
  { slug: "/tours/nepal-tours", label: "Nepal Tours", group: "Tours" },
  { slug: "/tours/photography", label: "Photography Tours", group: "Tours" },
  { slug: "/tours/helicopter", label: "Helicopter Tours", group: "Tours" },
  { slug: "/tours/heritage", label: "Heritage Tours", group: "Tours" },
  { slug: "/tours/day-tours", label: "Day Tours", group: "Tours" },
  { slug: "/tours/jungle-safari", label: "Jungle Safari", group: "Tours" },
  { slug: "/tours/mountain-biking", label: "Mountain Biking", group: "Tours" },

  { slug: "/multi-country", label: "India · Nepal · Bhutan · Tibet", group: "Multi-Country" },
  { slug: "/india-bhutan-nepal", label: "India · Bhutan · Nepal", group: "Multi-Country" },
];

export function normalizePageSlug(slug: string) {
  if (!slug || slug === "/") return "/";
  const withSlash = slug.startsWith("/") ? slug : `/${slug}`;
  return withSlash.replace(/\/+$/, "") || "/";
}

export function pageContentKey(slug: string) {
  return `page_photos_${normalizePageSlug(slug)}`;
}
