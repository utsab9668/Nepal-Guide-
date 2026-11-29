import Image from "next/image";
import Link from "next/link";
import { prisma } from "@/lib/db";
import { formatDate } from "@/lib/utils";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageHero from "@/components/animations/PageHero";
import FadeIn from "@/components/animations/FadeIn";
import StaggerChildren from "@/components/animations/StaggerChildren";

export const dynamic = "force-dynamic";
export const metadata = {
  title: "Travel Blog",
  description:
    "Trekking tips, destination guides, gear reviews, and inspiring stories from the Himalayas.",
};

export default async function BlogPage() {
  const posts = await prisma.blogPost
    .findMany({
      where: { status: "PUBLISHED" },
      include: { author: { select: { name: true } } },
      orderBy: { publishedAt: "desc" },
      take: 12,
    })
    .catch(() => []);

  return (
    <>
      <Navbar />

      <section className="relative h-[50vh] min-h-[340px] flex items-end overflow-hidden mt-[88px]">
        <Image
          src="https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1600"
          alt="Travel blog"
          fill
          className="object-cover scale-105"
          priority
        />
        <div className="absolute inset-0 bg-forest/60" />
        <PageHero className="relative container-custom pb-12">
          <p data-hero className="text-gold text-xs uppercase tracking-[0.3em] mb-2 opacity-0">
            Stories from the Trail
          </p>
          <h1 data-hero className="heading-lg text-white mb-3 opacity-0">
            Travel Blog
          </h1>
          <p data-hero className="text-white/80 max-w-xl opacity-0">
            Stories, guides, and tips straight from the trails.
          </p>
        </PageHero>
      </section>

      <section className="section-padding">
        <div className="container-custom">
          <FadeIn className="mb-10 text-center">
            <p className="text-gold text-sm uppercase tracking-widest mb-2">Latest Posts</p>
            <h2 className="heading-md text-forest">From the Mountains</h2>
          </FadeIn>

          {posts.length > 0 ? (
            <StaggerChildren className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {posts.map((post) => (
                <article
                  key={post.id}
                  className="bg-white rounded-2xl overflow-hidden border border-sand/30 card-hover"
                >
                  <Link href={`/blog/${post.slug}`}>
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={
                        post.coverImage ||
                        "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800"
                      }
                      alt={post.title}
                      fill
                      className="object-cover transition-transform duration-500 hover:scale-105"
                      sizes="(max-width:768px) 100vw, 33vw"
                    />
                  </div>
                  <div className="p-5">
                    <h2 className="font-heading text-lg font-semibold text-forest mb-2 line-clamp-2">
                      {post.title}
                    </h2>
                    {post.excerpt && (
                      <p className="text-sm text-dark/60 line-clamp-3 mb-4">{post.excerpt}</p>
                    )}
                    <div className="flex items-center justify-between text-xs text-dark/40">
                      <span>{post.author?.name || "Nepal Guide"}</span>
                      <span>{post.publishedAt ? formatDate(post.publishedAt) : ""}</span>
                    </div>
                  </div>
                  </Link>
                </article>
              ))}
            </StaggerChildren>
          ) : (
            <FadeIn className="text-center py-20">
              <p className="text-dark/50">
                Blog posts coming soon. Check back for trekking tips and destination guides.
              </p>
            </FadeIn>
          )}
        </div>
      </section>
      <Footer />
    </>
  );
}
