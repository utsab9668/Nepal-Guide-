import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import AdminSidebar from "@/components/admin/AdminSidebar";
import Link from "next/link";
import { formatDate } from "@/lib/utils";
import { Plus, Edit, Trash2, Eye, EyeOff } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function AdminBlogPage() {
  const session = await auth();
  if (!session?.user) redirect("/admin/login");

  const posts = await prisma.blogPost.findMany({
    include: { author: { select: { name: true } } },
    orderBy: { createdAt: "desc" },
  }).catch(() => []);

  return (
    <div className="flex min-h-screen">
      <AdminSidebar />
      <main className="flex-1 ml-64 p-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="font-heading text-2xl font-bold text-forest">Blog Posts</h1>
            <p className="text-sm text-dark/60">{posts.length} posts</p>
          </div>
          <Link href="/admin/blog/new" className="btn-primary text-sm py-2.5 px-4 flex items-center gap-2">
            <Plus className="h-4 w-4" /> New Post
          </Link>
        </div>

        <div className="bg-white rounded-xl border border-sand/30 overflow-hidden">
          {posts.length === 0 ? (
            <div className="p-12 text-center">
              <p className="text-dark/40 mb-4">No blog posts yet.</p>
              <Link href="/admin/blog/new" className="btn-primary text-sm">
                Write your first post
              </Link>
            </div>
          ) : (
            <div className="divide-y divide-sand/20">
              {posts.map((post) => (
                <div key={post.id} className="flex items-center justify-between p-5 hover:bg-cream/30 transition-colors">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className={`inline-block text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${
                        post.status === "PUBLISHED" ? "bg-green-100 text-green-700" :
                        post.status === "DRAFT" ? "bg-amber-100 text-amber-700" :
                        "bg-gray-100 text-gray-500"
                      }`}>
                        {post.status}
                      </span>
                      {post.coverImage && (
                        <span className="text-[10px] text-dark/40 uppercase tracking-wide">has image</span>
                      )}
                    </div>
                    <h3 className="font-semibold text-forest truncate">{post.title}</h3>
                    <p className="text-xs text-dark/40 mt-0.5">
                      {post.author?.name || "Admin"} &bull; {formatDate(post.createdAt)}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 ml-4 shrink-0">
                    {post.status === "PUBLISHED" && (
                      <Link
                        href={`/blog/${post.slug}`}
                        target="_blank"
                        className="p-2 text-dark/40 hover:text-forest rounded-lg hover:bg-cream transition-colors"
                        title="View live"
                      >
                        <Eye className="h-4 w-4" />
                      </Link>
                    )}
                    <Link
                      href={`/admin/blog/${post.id}`}
                      className="p-2 text-dark/40 hover:text-gold rounded-lg hover:bg-cream transition-colors"
                      title="Edit"
                    >
                      <Edit className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
