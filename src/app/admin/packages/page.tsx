import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import AdminSidebar from "@/components/admin/AdminSidebar";
import { formatPrice } from "@/lib/utils";
import Link from "next/link";
import { Plus, Eye, EyeOff } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function AdminPackagesPage() {
  const session = await auth();
  if (!session?.user) redirect("/admin/login");

  const packages = await prisma.package.findMany({
    include: { destination: { select: { name: true } }, _count: { select: { bookings: true } } },
    orderBy: { createdAt: "desc" },
  }).catch(() => []);

  return (
    <div className="flex min-h-screen">
      <AdminSidebar />
      <main className="flex-1 ml-64 p-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="font-heading text-2xl font-bold text-forest">Packages</h1>
            <p className="text-sm text-dark/60">{packages.length} packages</p>
          </div>
          <Link
            href="/admin/packages/new"
            className="btn-primary text-sm py-2.5 px-4"
          >
            <Plus className="h-4 w-4" />
            Add Package
          </Link>
        </div>

        <div className="bg-white rounded-xl border border-sand/30 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-cream/50 border-b border-sand/30">
                <tr>
                  <th className="text-left p-4 font-semibold text-forest">Package</th>
                  <th className="text-left p-4 font-semibold text-forest">Destination</th>
                  <th className="text-left p-4 font-semibold text-forest">Category</th>
                  <th className="text-left p-4 font-semibold text-forest">Duration</th>
                  <th className="text-left p-4 font-semibold text-forest">Price</th>
                  <th className="text-left p-4 font-semibold text-forest">Bookings</th>
                  <th className="text-left p-4 font-semibold text-forest">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-sand/20">
                {packages.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="p-8 text-center text-dark/40">
                      No packages yet. Run the seed or create one.
                    </td>
                  </tr>
                ) : (
                  packages.map((pkg) => (
                    <tr key={pkg.id} className="hover:bg-cream/30 transition-colors">
                      <td className="p-4">
                        <Link href={`/packages/${pkg.slug}`} className="font-medium text-forest hover:text-gold" target="_blank">
                          {pkg.title}
                        </Link>
                        {pkg.isFeatured && (
                          <span className="ml-2 text-[10px] bg-gold/20 text-gold px-1.5 py-0.5 rounded">Featured</span>
                        )}
                      </td>
                      <td className="p-4 text-dark/70">{pkg.destination?.name || "—"}</td>
                      <td className="p-4 text-dark/70 text-xs uppercase">{pkg.category.replace("_", " ")}</td>
                      <td className="p-4">{pkg.duration} days</td>
                      <td className="p-4 font-medium">
                        {formatPrice(Number(pkg.discountedPrice || pkg.price))}
                      </td>
                      <td className="p-4">{pkg._count.bookings}</td>
                      <td className="p-4">
                        {pkg.isPublished ? (
                          <span className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase text-green-700">
                            <Eye className="h-3 w-3" /> Published
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase text-dark/40">
                            <EyeOff className="h-3 w-3" /> Draft
                          </span>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}
