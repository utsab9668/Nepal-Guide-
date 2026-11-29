import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import AdminSidebar from "@/components/admin/AdminSidebar";
import Link from "next/link";
import { Plus, Eye, EyeOff, AlertTriangle, Mountain, Globe } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function AdminClimbingPage() {
  const session = await auth();
  if (!session?.user) redirect("/admin/login");

  const [regions, packages] = await Promise.all([
    prisma.climbingRegion.findMany({ orderBy: { sortOrder: "asc" }, include: { _count: { select: { packages: true } } } }).catch(() => []),
    prisma.climbingPackage.findMany({
      include: { region: { select: { name: true, slug: true } }, _count: { select: { itineraryDays: true, climbingEnquiries: true } } },
      orderBy: [{ regionId: "asc" }, { sortOrder: "asc" }],
    }).catch(() => []),
  ]);

  return (
    <div className="flex min-h-screen">
      <AdminSidebar />
      <main className="flex-1 ml-64 p-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="font-heading text-2xl font-bold text-forest">Peak Climbing</h1>
            <p className="text-sm text-dark/60">{packages.length} packages across {regions.length} regions</p>
          </div>
          <div className="flex gap-3">
            <Link href="/admin/climbing/regions/new" className="btn-secondary text-sm py-2.5 px-4 flex items-center gap-1.5">
              <Globe className="h-4 w-4" /> Add Region
            </Link>
            <Link href="/admin/climbing/packages/new" className="btn-primary text-sm py-2.5 px-4 flex items-center gap-1.5">
              <Plus className="h-4 w-4" /> Add Package
            </Link>
          </div>
        </div>

        {/* Regions overview */}
        {regions.length > 0 && (
          <div className="mb-8">
            <h2 className="font-semibold text-forest mb-4 flex items-center gap-2"><Globe className="h-4 w-4 text-gold" /> Regions</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
              {regions.map(r => (
                <Link key={r.id} href={`/admin/climbing/regions/${r.id}`}
                  className="bg-white border border-sand/30 rounded-xl p-4 hover:border-gold/50 hover:shadow-sm transition-all group">
                  <p className="font-semibold text-forest text-sm group-hover:text-gold transition-colors">{r.name}</p>
                  <p className="text-xs text-dark/40 mt-1">{r._count.packages} packages</p>
                  <span className={`mt-2 inline-block text-[10px] px-1.5 py-0.5 rounded font-medium ${r.isPublished ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"}`}>
                    {r.isPublished ? "Published" : "Draft"}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Packages table */}
        <div className="bg-white rounded-xl border border-sand/30 overflow-hidden">
          <div className="px-6 py-4 border-b border-sand/20 bg-cream/40 flex items-center justify-between">
            <h2 className="font-semibold text-forest flex items-center gap-2"><Mountain className="h-4 w-4 text-gold" /> All Climbing Packages</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-cream/50 border-b border-sand/30">
                <tr>
                  <th className="text-left p-4 font-semibold text-forest">Package</th>
                  <th className="text-left p-4 font-semibold text-forest">Region</th>
                  <th className="text-left p-4 font-semibold text-forest">Duration</th>
                  <th className="text-left p-4 font-semibold text-forest">Max Alt.</th>
                  <th className="text-left p-4 font-semibold text-forest">Price</th>
                  <th className="text-left p-4 font-semibold text-forest">Days</th>
                  <th className="text-left p-4 font-semibold text-forest">Enquiries</th>
                  <th className="text-left p-4 font-semibold text-forest">Status</th>
                  <th className="text-left p-4 font-semibold text-forest">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-sand/20">
                {packages.length === 0 ? (
                  <tr><td colSpan={9} className="p-8 text-center text-dark/40">No climbing packages yet. Click "Add Package" to create one.</td></tr>
                ) : packages.map(pkg => (
                  <tr key={pkg.id} className="hover:bg-cream/30 transition-colors">
                    <td className="p-4">
                      <div>
                        <Link href={`/admin/climbing/packages/${pkg.id}`} className="font-medium text-forest hover:text-gold flex items-center gap-1.5">
                          {pkg.title}
                          {pkg.hasUnverifiedData && <AlertTriangle className="h-3.5 w-3.5 text-amber-500" aria-label="Has unverified data" />}
                        </Link>
                        {pkg.isFeatured && <span className="text-[10px] bg-gold/20 text-gold px-1.5 py-0.5 rounded">Featured</span>}
                      </div>
                    </td>
                    <td className="p-4 text-dark/60 text-xs">{pkg.region?.name || "—"}</td>
                    <td className="p-4">{pkg.duration} days</td>
                    <td className="p-4 text-dark/60">{pkg.maxAltitude ? `${pkg.maxAltitude.toLocaleString()}m` : "—"}</td>
                    <td className="p-4 font-medium">{pkg.price || "—"}</td>
                    <td className="p-4 text-dark/60">{pkg._count.itineraryDays}</td>
                    <td className="p-4">{pkg._count.climbingEnquiries}</td>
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
                    <td className="p-4">
                      <div className="flex gap-2">
                        <Link href={`/admin/climbing/packages/${pkg.id}`} className="text-xs text-forest hover:text-gold">Edit</Link>
                        {pkg.isPublished && pkg.region && (
                          <Link href={`/peak-climbing/${pkg.region.slug}/${pkg.slug}`} target="_blank" className="text-xs text-dark/40 hover:text-forest">View →</Link>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Enquiries preview */}
        <EnquiriesPreview />
      </main>
    </div>
  );
}

async function EnquiriesPreview() {
  const enquiries = await prisma.climbingEnquiry.findMany({
    orderBy: { createdAt: "desc" }, take: 5,
    include: { package: { select: { title: true } } },
  }).catch(() => []);
  if (!enquiries.length) return null;
  return (
    <div className="mt-8">
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-semibold text-forest">Recent Climbing Enquiries</h2>
        <Link href="/admin/climbing/enquiries" className="text-xs text-gold hover:underline">View all →</Link>
      </div>
      <div className="bg-white rounded-xl border border-sand/30 divide-y divide-sand/20">
        {enquiries.map(e => (
          <div key={e.id} className="p-4 flex items-center justify-between gap-4">
            <div>
              <p className="font-medium text-forest text-sm">{e.fullName}</p>
              <p className="text-xs text-dark/50">{e.email} · {e.package?.title || "General"}</p>
            </div>
            <div className="text-right">
              <span className={`text-[10px] font-semibold uppercase px-2 py-0.5 rounded-full ${e.status === "NEW" ? "bg-purple-100 text-purple-700" : "bg-gray-100 text-gray-500"}`}>{e.status}</span>
              <p className="text-xs text-dark/40 mt-1">{new Date(e.createdAt).toLocaleDateString()}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
