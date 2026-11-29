import { prisma } from "@/lib/db";
import NavbarClient from "./NavbarClient";

async function getNavData() {
  try {
    const [peakPackages, expeditionPackages] = await Promise.all([
      prisma.package.findMany({
        where: { isPublished: true, category: "PEAK_CLIMBING" },
        select: { title: true, slug: true },
        orderBy: { isFeatured: "desc" },
        take: 5,
      }),
      prisma.package.findMany({
        where: { isPublished: true, category: "EXPEDITION" },
        select: { title: true, slug: true },
        orderBy: { isFeatured: "desc" },
        take: 5,
      }),
    ]);
    return { peakPackages, expeditionPackages };
  } catch {
    return { peakPackages: [], expeditionPackages: [] };
  }
}

export default async function Navbar() {
  const { peakPackages, expeditionPackages } = await getNavData();

  const peakClimbingLinks = peakPackages.map((p) => ({
    href: `/packages/${p.slug}`,
    label: p.title,
  }));
  const expeditionLinks = expeditionPackages.map((p) => ({
    href: `/packages/${p.slug}`,
    label: p.title,
  }));

  return (
    <NavbarClient
      peakClimbingLinks={peakClimbingLinks}
      expeditionLinks={expeditionLinks}
    />
  );
}
