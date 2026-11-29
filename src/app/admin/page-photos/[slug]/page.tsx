import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import AdminSidebar from "@/components/admin/AdminSidebar";
import PagePhotoEditor from "./PagePhotoEditor";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";

export const dynamic = "force-dynamic";

const SITE_PAGES: { slug: string; label: string; path: string }[] = [
  { slug: "home",                    label: "Home",                      path: "/" },
  { slug: "destinations",            label: "Destinations",              path: "/destinations" },
  { slug: "destinations-everest",    label: "Destinations › Everest Region",    path: "/destinations/everest-region" },
  { slug: "destinations-annapurna",  label: "Destinations › Annapurna Region",  path: "/destinations/annapurna-region" },
  { slug: "destinations-langtang",   label: "Destinations › Langtang Region",   path: "/destinations/langtang-region" },
  { slug: "destinations-manaslu",    label: "Destinations › Manaslu Region",    path: "/destinations/manaslu-region" },
  { slug: "destinations-dolpo",      label: "Destinations › Dolpo",      path: "/destinations/dolpo" },
  { slug: "destinations-india",      label: "Destinations › India",      path: "/destinations/india" },
  { slug: "destinations-bhutan",     label: "Destinations › Bhutan",     path: "/destinations/bhutan" },
  { slug: "destinations-tibet",      label: "Destinations › Tibet",      path: "/destinations/tibet" },
  { slug: "trekking",                label: "Trekking",                  path: "/trekking" },
  { slug: "trekking-everest",        label: "Trekking › Everest Region",        path: "/trekking/everest-region" },
  { slug: "trekking-annapurna",      label: "Trekking › Annapurna Region",      path: "/trekking/annapurna-region" },
  { slug: "trekking-manaslu",        label: "Trekking › Manaslu Region",        path: "/trekking/manaslu-region" },
  { slug: "trekking-langtang",       label: "Trekking › Langtang Region",       path: "/trekking/langtang-region" },
  { slug: "trekking-rolwaling",      label: "Trekking › Rolwaling Region",      path: "/trekking/rolwaling-region" },
  { slug: "peak-climbing",           label: "Peak Climbing",             path: "/peak-climbing" },
  { slug: "peak-climbing-everest",   label: "Peak Climbing › Everest Region",   path: "/peak-climbing/everest-region" },
  { slug: "peak-climbing-annapurna", label: "Peak Climbing › Annapurna Region", path: "/peak-climbing/annapurna-region" },
  { slug: "peak-climbing-manaslu",   label: "Peak Climbing › Manaslu Region",   path: "/peak-climbing/manaslu-region" },
  { slug: "peak-climbing-langtang",  label: "Peak Climbing › Langtang Region",  path: "/peak-climbing/langtang-region" },
  { slug: "peak-climbing-rolwaling", label: "Peak Climbing › Rolwaling Region", path: "/peak-climbing/rolwaling-region" },
  { slug: "expeditions",             label: "Expeditions",               path: "/expeditions" },
  { slug: "tours",                   label: "Tours",                     path: "/tours" },
  { slug: "tours-nepal",             label: "Tours › Nepal Tours",       path: "/tours/nepal-tours" },
  { slug: "tours-photography",       label: "Tours › Photography Tours", path: "/tours/photography" },
  { slug: "tours-helicopter",        label: "Tours › Helicopter Tours",  path: "/tours/helicopter" },
  { slug: "tours-heritage",          label: "Tours › Heritage Tours",    path: "/tours/heritage" },
  { slug: "tours-day",               label: "Tours › Day Tours",         path: "/tours/day-tours" },
  { slug: "tours-biking",            label: "Tours › Mountain Biking",   path: "/tours/mountain-biking" },
  { slug: "tours-safari",            label: "Tours › Jungle Safari",     path: "/tours/jungle-safari" },
  { slug: "india-bhutan-nepal",      label: "India · Bhutan · Nepal",    path: "/india-bhutan-nepal" },
  { slug: "about-us",                label: "About Us",                  path: "/about-us" },
  { slug: "our-team",                label: "Our Team",                  path: "/our-team" },
  { slug: "our-guides",              label: "Our Guides",                path: "/our-guides" },
  { slug: "why-choose-us",           label: "Why Choose Us",             path: "/why-choose-us" },
  { slug: "gallery",                 label: "Gallery",                   path: "/gallery" },
  { slug: "blog",                    label: "Blog",                      path: "/blog" },
  { slug: "contact-us",              label: "Contact Us",                path: "/contact-us" },
];

interface Props {
  params: Promise<{ slug: string }>;
}

export default async function EditPageContentPage({ params }: Props) {
  const session = await auth();
  if (!session?.user) redirect("/admin/login");

  const { slug } = await params;
  const pageInfo = SITE_PAGES.find((p) => p.slug === slug);
  if (!pageInfo) notFound();

  // Load saved content from SiteSetting
  const key = `page_content_${slug}`;
  const record = await prisma.siteSetting.findUnique({ where: { key } }).catch(() => null);
  const saved = (record?.value as any) || {};

  return (
    <div className="flex min-h-screen">
      <AdminSidebar />
      <main className="flex-1 ml-64 p-8">
        <div className="mb-7">
          <Link
            href="/admin/page-photos"
            className="inline-flex items-center gap-1.5 text-sm text-dark/50 hover:text-forest transition-colors mb-4"
          >
            <ChevronLeft className="h-4 w-4" /> All Pages
          </Link>
          <h1 className="font-heading text-2xl font-bold text-forest">{pageInfo.label}</h1>
          <p className="text-sm text-dark/50 mt-1">
            Edit text, images, and gallery photos for this page. Changes go live immediately after saving.
          </p>
        </div>

        <PagePhotoEditor
          pageSlug={slug}
          pageLabel={pageInfo.label}
          pagePath={pageInfo.path}
          initialHero={saved.heroImage || ""}
          initialGallery={saved.galleryImages || []}
          initialHeading={saved.heading || ""}
          initialSubheading={saved.subheading || ""}
          initialIntro={saved.intro || ""}
          initialBodyText={saved.bodyText || ""}
          initialSections={saved.customSections || []}
        />
      </main>
    </div>
  );
}
