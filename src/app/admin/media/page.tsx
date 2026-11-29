import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import AdminSidebar from "@/components/admin/AdminSidebar";
import MediaLibraryClient from "./MediaLibraryClient";

export const dynamic = "force-dynamic";

export default async function AdminMediaPage() {
  const session = await auth();
  if (!session?.user) redirect("/admin/login");

  return (
    <div className="flex min-h-screen">
      <AdminSidebar />
      <main className="flex-1 ml-64 p-8">
        <div className="mb-8">
          <h1 className="font-heading text-2xl font-bold text-forest">Media Library</h1>
          <p className="text-sm text-dark/60 mt-1">All uploaded images across the site.</p>
        </div>
        <MediaLibraryClient />
      </main>
    </div>
  );
}
