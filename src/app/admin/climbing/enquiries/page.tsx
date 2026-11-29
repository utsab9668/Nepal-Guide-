import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import AdminSidebar from "@/components/admin/AdminSidebar";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function ClimbingEnquiriesPage() {
  const session = await auth();
  if (!session?.user) redirect("/admin/login");

  const enquiries = await prisma.climbingEnquiry.findMany({
    orderBy: { createdAt: "desc" },
    take: 100,
    include: { package: { select: { title: true, slug: true } } },
  }).catch(() => []);

  return (
    <div className="flex min-h-screen">
      <AdminSidebar />
      <main className="flex-1 ml-64 p-8">
        <div className="mb-6 flex items-center gap-4">
          <Link href="/admin/climbing" className="text-dark/40 hover:text-forest"><ArrowLeft className="h-5 w-5" /></Link>
          <div>
            <h1 className="font-heading text-2xl font-bold text-forest">Climbing Enquiries</h1>
            <p className="text-sm text-dark/60">{enquiries.length} total enquiries</p>
          </div>
        </div>

        <div className="space-y-4">
          {enquiries.length === 0 ? (
            <div className="bg-white rounded-xl border border-sand/30 p-8 text-center text-dark/40">No climbing enquiries yet.</div>
          ) : enquiries.map(e => (
            <div key={e.id} className="bg-white rounded-xl border border-sand/30 p-5">
              <div className="flex items-start justify-between gap-4 mb-3">
                <div>
                  <p className="font-semibold text-forest">{e.fullName}</p>
                  <p className="text-xs text-dark/50">
                    {e.email}{e.phone && ` · ${e.phone}`}{e.country && ` · ${e.country}`}
                    {e.travelers && ` · ${e.travelers} traveler${e.travelers !== 1 ? "s" : ""}`}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`text-[10px] font-semibold uppercase px-2 py-0.5 rounded-full ${e.status === "NEW" ? "bg-purple-100 text-purple-700" : e.status === "CONTACTED" ? "bg-blue-100 text-blue-700" : "bg-green-100 text-green-700"}`}>
                    {e.status}
                  </span>
                </div>
              </div>
              <p className="text-sm text-dark/70 leading-relaxed mb-2">{e.message}</p>
              <div className="flex items-center justify-between text-xs text-dark/40 flex-wrap gap-2">
                <div className="flex gap-3">
                  {e.package && <span className="bg-cream px-2 py-0.5 rounded">Package: {e.package.title}</span>}
                  {e.preferredDate && <span>Preferred: {e.preferredDate}</span>}
                </div>
                <span>{new Date(e.createdAt).toLocaleString()}</span>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
