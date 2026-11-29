import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { z } from "zod";

const STAFF_ROLES = ["SUPER_ADMIN", "ADMIN", "MANAGER", "CONTENT_EDITOR"];

function requireStaff(session: any): NextResponse | null {
  if (!session?.user) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }
  if (!STAFF_ROLES.includes(session.user.role as string)) {
    return NextResponse.json(
      { error: `Role '${session.user.role}' cannot access this resource` },
      { status: 403 }
    );
  }
  return null;
}

function slugify(text: string) {
  return text
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-")
    .replace(/[^\w-]+/g, "")
    .replace(/--+/g, "-")
    .slice(0, 80);
}

const blogSchema = z.object({
  title: z.string().min(1, "Title is required"),
  excerpt: z.string().optional().default(""),
  content: z.string().min(1, "Content is required"),
  coverImage: z.string().optional().default(""),
  status: z.enum(["DRAFT", "PUBLISHED"]).default("DRAFT"),
  seoTitle: z.string().optional().default(""),
  seoDescription: z.string().optional().default(""),
});

export async function GET(req: NextRequest) {
  const session = await auth();
  const err = requireStaff(session);
  if (err) return err;

  const { searchParams } = new URL(req.url);
  const page = parseInt(searchParams.get("page") || "1");
  const limit = parseInt(searchParams.get("limit") || "20");

  const [posts, total] = await Promise.all([
    prisma.blogPost.findMany({
      include: { author: { select: { name: true, email: true } } },
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * limit,
      take: limit,
    }),
    prisma.blogPost.count(),
  ]);

  return NextResponse.json({ posts, total, page, limit });
}

export async function POST(req: NextRequest) {
  const session = await auth();
  const err = requireStaff(session);
  if (err) return err;

  try {
    const body = await req.json();
    const data = blogSchema.parse(body);

    let slug = slugify(data.title);
    // Ensure unique slug
    const existing = await prisma.blogPost.findUnique({ where: { slug } });
    if (existing) slug = `${slug}-${Date.now()}`;

    const post = await prisma.blogPost.create({
      data: {
        title: data.title,
        slug,
        excerpt: data.excerpt || null,
        content: data.content,
        coverImage: data.coverImage || null,
        status: data.status as any,
        publishedAt: data.status === "PUBLISHED" ? new Date() : null,
        authorId: session!.user.id,
        seoTitle: data.seoTitle || null,
        seoDescription: data.seoDescription || null,
      },
    });

    return NextResponse.json({ success: true, post });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: "Validation error", details: error.errors }, { status: 400 });
    }
    console.error("[BLOG CREATE ERROR]", error);
    return NextResponse.json(
      { error: "Failed to create post", detail: error instanceof Error ? error.message : String(error) },
      { status: 500 }
    );
  }
}
