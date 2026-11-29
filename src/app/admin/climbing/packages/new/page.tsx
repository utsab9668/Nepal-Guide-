import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import AdminSidebar from "@/components/admin/AdminSidebar";
import ClimbingPackageForm from "@/components/admin/ClimbingPackageForm";

export const dynamic = "force-dynamic";

export default async function NewClimbingPackagePage() {
  const session = await auth();
  if (!session?.user) redirect("/admin/login");
  const regions = await prisma.climbingRegion.findMany({ orderBy: { sortOrder: "asc" } }).catch(() => []);
  return (
    <div className="flex min-h-screen">
      <AdminSidebar />
      <main className="flex-1 ml-64 p-8">
        <div className="mb-6">
          <h1 className="font-heading text-2xl font-bold text-forest">Add Climbing Package</h1>
          <p className="text-sm text-dark/60">Create a new peak climbing expedition package.</p>
        </div>
        <ClimbingPackageForm regions={regions} />
      </main>
    </div>
  );
}
