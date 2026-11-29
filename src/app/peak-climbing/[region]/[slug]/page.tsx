import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import DbClimbingDetailPage from "@/components/climbing/DbClimbingDetailPage";
import type { Metadata } from "next";

interface Props {
  params: Promise<{ region: string; slug: string }>;
}

async function getPackage(slug: string) {
  try {
    return await prisma.climbingPackage.findUnique({
      where: { slug, isPublished: true },
      include: {
        region: true,
        images: { orderBy: { sortOrder: "asc" } },
        itineraryDays: { orderBy: { dayNumber: "asc" } },
        inclusions: { orderBy: { sortOrder: "asc" } },
        exclusions: { orderBy: { sortOrder: "asc" } },
        faqs: { orderBy: { sortOrder: "asc" } },
        equipment: { orderBy: { sortOrder: "asc" } },
        departures: true,
      },
    });
  } catch {
    return null;
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const pkg = await getPackage(slug);
  if (!pkg) return { title: "Peak Climbing | Nepal Treks" };
  return {
    title: pkg.seoTitle || `${pkg.title} | Nepal Treks`,
    description: pkg.seoDescription || pkg.shortDescription || `${pkg.title} — ${pkg.duration}-day expedition in Nepal.`,
    openGraph: { title: pkg.title, description: pkg.shortDescription || "", images: pkg.heroImage ? [pkg.heroImage] : [] },
  };
}

export default async function DynamicClimbingPackagePage({ params }: Props) {
  const { region, slug } = await params;
  const pkg = await getPackage(slug);

  // If no published DB record, let Next.js fall through to the static page under
  // the same path (the existing pages like /peak-climbing/everest-region/island-peak-climbing).
  // We do this by returning notFound() so the more-specific static segment takes over.
  if (!pkg) {
    // This dynamic catch-all only fires when there is NO more-specific static page.
    // If there IS a static page Next.js uses that first. So if we get here with no
    // DB record it truly doesn't exist.
    notFound();
  }

  // Increment view count asynchronously
  prisma.climbingPackage.update({ where: { id: pkg.id }, data: { viewCount: { increment: 1 } } }).catch(() => {});

  return <DbClimbingDetailPage pkg={pkg} regionSlug={region} />;
}
