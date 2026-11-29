import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import AdminSidebar from "@/components/admin/AdminSidebar";
import Link from "next/link";
import { Plus, Eye, EyeOff } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function AdminDestinationsPage() {
  const session = await auth();
  if (!session?.user) redirect("/admin/login");

  const destinations = await prisma.destination.findMany({
    include: { _count: { select: { packages: true } } },
    orderBy: { sortOrder: "asc" },
  }).catch(() => []);

  return (
    <div className="flex min-h-screen">
      <AdminSidebar />
      <main className="flex-1 ml-64 p-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="font-heading text-2xl font-bold text-forest">Destinations</h1>
            <p className="text-sm text-dark/60">{destinations.length} destinations</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {destinations.map((dest) => (
            <div key={dest.id} className="bg-white rounded-xl border border-sand/30 p-5">
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-heading font-semibold text-forest">{dest.name}</h3>
                {dest.isPublished ? (
                  <Eye className="h-4 w-4 text-green-600" />
                ) : (
                  <EyeOff className="h-4 w-4 text-dark/30" />
                )}
              </div>
              <p className="text-xs text-dark/50 mb-3 line-clamp-2">{dest.shortDescription}</p>
              <div className="flex items-center justify-between text-xs text-dark/40">
                <span>{dest._count.packages} packages</span>
                {dest.highestElevation && <span>{dest.highestElevation.toLocaleString()}m</span>}
              </div>
              {dest.isFeatured && (
                <span className="inline-block mt-2 text-[10px] bg-gold/20 text-gold px-2 py-0.5 rounded">Featured</span>
              )}
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
