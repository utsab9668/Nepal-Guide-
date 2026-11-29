import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import AdminSidebar from "@/components/admin/AdminSidebar";
import BlogEditor from "../BlogEditor";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { notFound } from "next/navigation";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function EditBlogPostPage({ params }: Props) {
  const session = await auth();
  if (!session?.user) redirect("/admin/login");

  const { id } = await params;
  const post = await prisma.blogPost.findUnique({ where: { id } }).catch(() => null);
  if (!post) notFound();

  return (
    <div className="flex min-h-screen">
      <AdminSidebar />
      <main className="flex-1 ml-64 p-8">
        <div className="mb-6">
          <Link href="/admin/blog" className="inline-flex items-center gap-1.5 text-sm text-dark/50 hover:text-forest transition-colors mb-4">
            <ChevronLeft className="h-4 w-4" /> Back to Blog
          </Link>
          <div className="flex items-center justify-between">
            <h1 className="font-heading text-2xl font-bold text-forest">Edit Post</h1>
            {post.status === "PUBLISHED" && (
              <Link
                href={`/blog/${post.slug}`}
                target="_blank"
                className="text-sm text-gold hover:underline"
              >
                View live →
              </Link>
            )}
          </div>
        </div>
        <BlogEditor
          initialData={{
            id: post.id,
            title: post.title,
            excerpt: post.excerpt || "",
            content: post.content,
            coverImage: post.coverImage || "",
            status: post.status as any,
            seoTitle: post.seoTitle || "",
            seoDescription: post.seoDescription || "",
          }}
        />
      </main>
    </div>
  );
}
