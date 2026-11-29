import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import AdminSidebar from "@/components/admin/AdminSidebar";
import { 
  CalendarCheck, MessageSquare, Package, Users, 
  TrendingUp, Clock, CheckCircle, AlertCircle 
} from "lucide-react";
import Link from "next/link";
import { formatDate, formatPrice } from "@/lib/utils";

export const dynamic = "force-dynamic";

async function getDashboardStats() {
  try {
    const [
      totalBookings,
      pendingBookings,
      confirmedBookings,
      newEnquiries,
      totalPackages,
      totalCustomers,
      recentBookings,
      recentEnquiries,
    ] = await Promise.all([
      prisma.booking.count(),
      prisma.booking.count({ where: { status: "PENDING" } }),
      prisma.booking.count({ where: { status: "CONFIRMED" } }),
      prisma.enquiry.count({ where: { status: "NEW" } }),
      prisma.package.count({ where: { isPublished: true } }),
      prisma.user.count({ where: { role: "CUSTOMER" } }),
      prisma.booking.findMany({
        take: 5,
        orderBy: { createdAt: "desc" },
        include: { package: { select: { title: true } } },
      }),
      prisma.enquiry.findMany({
        take: 5,
        orderBy: { createdAt: "desc" },
      }),
    ]);

    return {
      totalBookings,
      pendingBookings,
      confirmedBookings,
      newEnquiries,
      totalPackages,
      totalCustomers,
      recentBookings,
      recentEnquiries,
    };
  } catch {
    return {
      totalBookings: 0,
      pendingBookings: 0,
      confirmedBookings: 0,
      newEnquiries: 0,
      totalPackages: 0,
      totalCustomers: 0,
      recentBookings: [],
      recentEnquiries: [],
    };
  }
}

export default async function AdminDashboardPage() {
  const session = await auth();
  if (!session?.user) redirect("/admin/login");

  const stats = await getDashboardStats();

  const cards = [
    { label: "Total Bookings", value: stats.totalBookings, icon: CalendarCheck, color: "bg-blue-500" },
    { label: "Pending Bookings", value: stats.pendingBookings, icon: Clock, color: "bg-amber-500" },
    { label: "Confirmed", value: stats.confirmedBookings, icon: CheckCircle, color: "bg-green-500" },
    { label: "New Enquiries", value: stats.newEnquiries, icon: MessageSquare, color: "bg-purple-500" },
    { label: "Published Packages", value: stats.totalPackages, icon: Package, color: "bg-forest" },
    { label: "Customers", value: stats.totalCustomers, icon: Users, color: "bg-gold" },
  ];

  return (
    <div className="flex min-h-screen">
      <AdminSidebar />
      <main className="flex-1 ml-64 p-8">
        <div className="mb-8">
          <h1 className="font-heading text-2xl font-bold text-forest">Dashboard</h1>
          <p className="text-sm text-dark/60">
            Welcome back, {session.user.name || session.user.email}
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
          {cards.map((card) => (
            <div key={card.label} className="bg-white rounded-xl border border-sand/30 p-5 flex items-center gap-4">
              <div className={`${card.color} p-3 rounded-xl text-white`}>
                <card.icon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-2xl font-bold text-forest">{card.value}</p>
                <p className="text-xs text-dark/50">{card.label}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Bookings */}
          <div className="bg-white rounded-xl border border-sand/30">
            <div className="flex items-center justify-between p-5 border-b border-sand/20">
              <h2 className="font-heading font-semibold text-forest">Recent Bookings</h2>
              <Link href="/admin/bookings" className="text-xs text-gold hover:underline">View all</Link>
            </div>
            <div className="divide-y divide-sand/20">
              {stats.recentBookings.length === 0 ? (
                <p className="p-5 text-sm text-dark/40">No bookings yet</p>
              ) : (
                stats.recentBookings.map((b) => (
                  <div key={b.id} className="p-4 flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-forest">{b.fullName}</p>
                      <p className="text-xs text-dark/50">
                        {b.package?.title || "Custom"} • {b.reference}
                      </p>
                    </div>
                    <div className="text-right">
                      <span className={`inline-block text-[10px] font-semibold uppercase px-2 py-0.5 rounded-full ${
                        b.status === "PENDING" ? "bg-amber-100 text-amber-700" :
                        b.status === "CONFIRMED" ? "bg-green-100 text-green-700" :
                        "bg-gray-100 text-gray-600"
                      }`}>
                        {b.status}
                      </span>
                      <p className="text-[10px] text-dark/40 mt-1">{formatDate(b.createdAt)}</p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Recent Enquiries */}
          <div className="bg-white rounded-xl border border-sand/30">
            <div className="flex items-center justify-between p-5 border-b border-sand/20">
              <h2 className="font-heading font-semibold text-forest">Recent Enquiries</h2>
              <Link href="/admin/enquiries" className="text-xs text-gold hover:underline">View all</Link>
            </div>
            <div className="divide-y divide-sand/20">
              {stats.recentEnquiries.length === 0 ? (
                <p className="p-5 text-sm text-dark/40">No enquiries yet</p>
              ) : (
                stats.recentEnquiries.map((e) => (
                  <div key={e.id} className="p-4 flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-forest">{e.fullName}</p>
                      <p className="text-xs text-dark/50 line-clamp-1">{e.message}</p>
                    </div>
                    <div className="text-right">
                      <span className={`inline-block text-[10px] font-semibold uppercase px-2 py-0.5 rounded-full ${
                        e.status === "NEW" ? "bg-purple-100 text-purple-700" : "bg-gray-100 text-gray-600"
                      }`}>
                        {e.status}
                      </span>
                      <p className="text-[10px] text-dark/40 mt-1">{formatDate(e.createdAt)}</p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
