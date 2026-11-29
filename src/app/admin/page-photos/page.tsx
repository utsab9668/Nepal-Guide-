import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import AdminSidebar from "@/components/admin/AdminSidebar";
import Link from "next/link";
import { Edit, Globe } from "lucide-react";

export const dynamic = "force-dynamic";

const SITE_PAGES = [
  { slug: "home",                    label: "Home",                      path: "/",                          group: "Main" },
  { slug: "destinations",            label: "Destinations",              path: "/destinations",              group: "Destinations" },
  { slug: "destinations-everest",    label: "Everest Region",            path: "/destinations/everest-region",    group: "Destinations" },
  { slug: "destinations-annapurna",  label: "Annapurna Region",          path: "/destinations/annapurna-region",  group: "Destinations" },
  { slug: "destinations-langtang",   label: "Langtang Region",           path: "/destinations/langtang-region",   group: "Destinations" },
  { slug: "destinations-manaslu",    label: "Manaslu Region",            path: "/destinations/manaslu-region",    group: "Destinations" },
  { slug: "destinations-dolpo",      label: "Dolpo",                     path: "/destinations/dolpo",             group: "Destinations" },
  { slug: "destinations-india",      label: "India",                     path: "/destinations/india",             group: "Destinations" },
  { slug: "destinations-bhutan",     label: "Bhutan",                    path: "/destinations/bhutan",            group: "Destinations" },
  { slug: "destinations-tibet",      label: "Tibet",                     path: "/destinations/tibet",             group: "Destinations" },
  { slug: "trekking",                label: "Trekking",                  path: "/trekking",                  group: "Trekking" },
  { slug: "trekking-everest",        label: "Trekking › Everest",        path: "/trekking/everest-region",   group: "Trekking" },
  { slug: "trekking-annapurna",      label: "Trekking › Annapurna",      path: "/trekking/annapurna-region", group: "Trekking" },
  { slug: "trekking-manaslu",        label: "Trekking › Manaslu",        path: "/trekking/manaslu-region",   group: "Trekking" },
  { slug: "trekking-langtang",       label: "Trekking › Langtang",       path: "/trekking/langtang-region",  group: "Trekking" },
  { slug: "trekking-rolwaling",      label: "Trekking › Rolwaling",      path: "/trekking/rolwaling-region", group: "Trekking" },
  { slug: "peak-climbing",           label: "Peak Climbing",             path: "/peak-climbing",             group: "Peak Climbing" },
  { slug: "peak-climbing-everest",   label: "Peak Climbing › Everest",   path: "/peak-climbing/everest-region",   group: "Peak Climbing" },
  { slug: "peak-climbing-annapurna", label: "Peak Climbing › Annapurna", path: "/peak-climbing/annapurna-region", group: "Peak Climbing" },
  { slug: "peak-climbing-manaslu",   label: "Peak Climbing › Manaslu",   path: "/peak-climbing/manaslu-region",   group: "Peak Climbing" },
  { slug: "peak-climbing-langtang",  label: "Peak Climbing › Langtang",  path: "/peak-climbing/langtang-region",  group: "Peak Climbing" },
  { slug: "peak-climbing-rolwaling", label: "Peak Climbing › Rolwaling", path: "/peak-climbing/rolwaling-region", group: "Peak Climbing" },
  { slug: "expeditions",             label: "Expeditions",               path: "/expeditions",               group: "Expeditions" },
  { slug: "tours",                   label: "Tours",                     path: "/tours",                     group: "Tours" },
  { slug: "tours-nepal",             label: "Tours › Nepal Tours",       path: "/tours/nepal-tours",         group: "Tours" },
  { slug: "tours-photography",       label: "Tours › Photography",       path: "/tours/photography",         group: "Tours" },
  { slug: "tours-helicopter",        label: "Tours › Helicopter",        path: "/tours/helicopter",          group: "Tours" },
  { slug: "tours-heritage",          label: "Tours › Heritage",          path: "/tours/heritage",            group: "Tours" },
  { slug: "tours-day",               label: "Tours › Day Tours",         path: "/tours/day-tours",           group: "Tours" },
  { slug: "tours-biking",            label: "Tours › Mountain Biking",   path: "/tours/mountain-biking",     group: "Tours" },
  { slug: "tours-safari",            label: "Tours › Jungle Safari",     path: "/tours/jungle-safari",       group: "Tours" },
  { slug: "india-bhutan-nepal",      label: "India · Bhutan · Nepal",    path: "/india-bhutan-nepal",        group: "Special" },
  { slug: "about-us",                label: "About Us",                  path: "/about-us",                  group: "Company" },
  { slug: "our-team",                label: "Our Team",                  path: "/our-team",                  group: "Company" },
  { slug: "our-guides",              label: "Our Guides",                path: "/our-guides",                group: "Company" },
  { slug: "why-choose-us",           label: "Why Choose Us",             path: "/why-choose-us",             group: "Company" },
  { slug: "gallery",                 label: "Gallery",                   path: "/gallery",                   group: "Company" },
  { slug: "blog",                    label: "Blog",                      path: "/blog",                      group: "Main" },
  { slug: "contact-us",              label: "Contact Us",                path: "/contact-us",                group: "Main" },
];

// Group pages
const groups = Array.from(new Set(SITE_PAGES.map((p) => p.group)));

export default async function AdminPagePhotosPage() {
  const session = await auth();
  if (!session?.user) redirect("/admin/login");

  return (
    <div className="flex min-h-screen">
      <AdminSidebar />
      <main className="flex-1 ml-64 p-8">
        <div className="mb-8">
          <h1 className="font-heading text-2xl font-bold text-forest">Page Editor</h1>
          <p className="text-sm text-dark/60 mt-1">
            Edit text, headings, images, and photo galleries for every page on the site.
          </p>
        </div>

        <div className="space-y-8">
          {groups.map((group) => {
            const groupPages = SITE_PAGES.filter((p) => p.group === group);
            return (
              <div key={group}>
                <h2 className="text-xs font-bold uppercase tracking-widest text-dark/40 mb-3 px-1">
                  {group}
                </h2>
                <div className="bg-white rounded-xl border border-sand/30 overflow-hidden">
                  {groupPages.map((pg, i) => (
                    <div
                      key={pg.slug}
                      className={`flex items-center justify-between px-5 py-3.5 hover:bg-cream/30 transition-colors ${
                        i < groupPages.length - 1 ? "border-b border-sand/20" : ""
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="p-1.5 rounded-lg bg-forest/10 text-forest">
                          <Globe className="h-3.5 w-3.5" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-dark">{pg.label}</p>
                          <p className="text-xs text-dark/40">{pg.path}</p>
                        </div>
                      </div>
                      <Link
                        href={`/admin/page-photos/${pg.slug}`}
                        className="flex items-center gap-1.5 text-xs font-medium text-gold hover:text-forest transition-colors px-3 py-1.5 rounded-lg hover:bg-cream border border-sand/40"
                      >
                        <Edit className="h-3.5 w-3.5" />
                        Edit Content &amp; Photos
                      </Link>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
}
