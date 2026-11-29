import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import AdminSidebar from "@/components/admin/AdminSidebar";
import { formatDate, formatPrice } from "@/lib/utils";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function AdminBookingsPage() {
  const session = await auth();
  if (!session?.user) redirect("/admin/login");

  const bookings = await prisma.booking.findMany({
    include: { package: { select: { title: true, slug: true } } },
    orderBy: { createdAt: "desc" },
    take: 50,
  }).catch(() => []);

  return (
    <div className="flex min-h-screen">
      <AdminSidebar />
      <main className="flex-1 ml-64 p-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="font-heading text-2xl font-bold text-forest">Bookings</h1>
            <p className="text-sm text-dark/60">{bookings.length} total bookings</p>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-sand/30 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-cream/50 border-b border-sand/30">
                <tr>
                  <th className="text-left p-4 font-semibold text-forest">Reference</th>
                  <th className="text-left p-4 font-semibold text-forest">Customer</th>
                  <th className="text-left p-4 font-semibold text-forest">Package</th>
                  <th className="text-left p-4 font-semibold text-forest">Travellers</th>
                  <th className="text-left p-4 font-semibold text-forest">Amount</th>
                  <th className="text-left p-4 font-semibold text-forest">Status</th>
                  <th className="text-left p-4 font-semibold text-forest">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-sand/20">
                {bookings.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="p-8 text-center text-dark/40">
                      No bookings yet. They will appear here when customers submit requests.
                    </td>
                  </tr>
                ) : (
                  bookings.map((b) => (
                    <tr key={b.id} className="hover:bg-cream/30 transition-colors">
                      <td className="p-4 font-mono text-xs text-forest">{b.reference}</td>
                      <td className="p-4">
                        <p className="font-medium">{b.fullName}</p>
                        <p className="text-xs text-dark/50">{b.email}</p>
                      </td>
                      <td className="p-4 text-dark/70">
                        {b.package?.title || "—"}
                      </td>
                      <td className="p-4">{b.travellers}</td>
                      <td className="p-4 font-medium">
                        {b.totalAmount ? formatPrice(Number(b.totalAmount)) : "—"}
                      </td>
                      <td className="p-4">
                        <span className={`inline-block text-[10px] font-semibold uppercase px-2 py-0.5 rounded-full ${
                          b.status === "PENDING" ? "bg-amber-100 text-amber-700" :
                          b.status === "CONFIRMED" ? "bg-green-100 text-green-700" :
                          b.status === "CANCELLED" ? "bg-red-100 text-red-700" :
                          b.status === "COMPLETED" ? "bg-blue-100 text-blue-700" :
                          "bg-gray-100 text-gray-600"
                        }`}>
                          {b.status.replace("_", " ")}
                        </span>
                      </td>
                      <td className="p-4 text-xs text-dark/50">{formatDate(b.createdAt)}</td>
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
