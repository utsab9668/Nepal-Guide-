import { auth } from "@/lib/auth";
import { redirect, notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import AdminSidebar from "@/components/admin/AdminSidebar";
import ClimbingPackageForm from "@/components/admin/ClimbingPackageForm";

export const dynamic = "force-dynamic";

export default async function EditClimbingPackagePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const session = await auth();
  if (!session?.user) redirect("/admin/login");

  const [pkg, regions] = await Promise.all([
    prisma.climbingPackage.findUnique({
      where: { id },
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
    }).catch(() => null),
    prisma.climbingRegion.findMany({ orderBy: { sortOrder: "asc" } }).catch(() => []),
  ]);

  if (!pkg) notFound();

  return (
    <div className="flex min-h-screen">
      <AdminSidebar />
      <main className="flex-1 ml-64 p-8">
        <div className="mb-6">
          <h1 className="font-heading text-2xl font-bold text-forest">Edit: {pkg.title}</h1>
          <p className="text-sm text-dark/60">Update package details, itinerary, inclusions, FAQs and departures.</p>
        </div>
        <ClimbingPackageForm regions={regions} initialData={pkg as any} />
      </main>
    </div>
  );
}
