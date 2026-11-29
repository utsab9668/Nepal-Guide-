import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import AdminSidebar from "@/components/admin/AdminSidebar";
import BlogEditor from "../BlogEditor";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";

export default async function NewBlogPostPage() {
  const session = await auth();
  if (!session?.user) redirect("/admin/login");

  return (
    <div className="flex min-h-screen">
      <AdminSidebar />
      <main className="flex-1 ml-64 p-8">
        <div className="mb-6">
          <Link href="/admin/blog" className="inline-flex items-center gap-1.5 text-sm text-dark/50 hover:text-forest transition-colors mb-4">
            <ChevronLeft className="h-4 w-4" /> Back to Blog
          </Link>
          <h1 className="font-heading text-2xl font-bold text-forest">New Blog Post</h1>
        </div>
        <BlogEditor />
      </main>
    </div>
  );
}
