import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { formatDate } from "@/lib/utils";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import BlogBody from "@/components/shared/BlogBody";

export const dynamic = "force-dynamic";

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await prisma.blogPost.findUnique({
    where: { slug },
    include: { author: { select: { name: true } } },
  });

  if (!post || post.status !== "PUBLISHED") notFound();

  return (
    <>
      <Navbar />
      <article className="pt-28 pb-16">
        <div className="container-custom max-w-3xl">
          <Link href="/blog" className="text-sm text-gold hover:underline mb-6 inline-block">
            ← All posts
          </Link>
          <p className="text-xs uppercase tracking-widest text-dark/40 mb-3">
            {post.author?.name || "Nepal Guide"}
            {post.publishedAt ? ` · ${formatDate(post.publishedAt)}` : ""}
          </p>
          <h1 className="heading-lg text-forest mb-6">{post.title}</h1>
          {post.coverImage && (
            <div className="relative aspect-[16/9] rounded-2xl overflow-hidden mb-10 bg-sand/20">
              <Image src={post.coverImage} alt={post.title} fill className="object-cover" priority />
            </div>
          )}
          <BlogBody content={post.content} />
        </div>
      </article>
      <Footer />
    </>
  );
}
