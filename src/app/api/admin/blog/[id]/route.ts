import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { z } from "zod";

const STAFF_ROLES = ["SUPER_ADMIN", "ADMIN", "MANAGER", "CONTENT_EDITOR"];

function requireStaff(session: any): NextResponse | null {
  if (!session?.user) return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  if (!STAFF_ROLES.includes(session.user.role as string))
    return NextResponse.json({ error: `Role '${session.user.role}' is not allowed` }, { status: 403 });
  return null;
}

const updateSchema = z.object({
  title: z.string().min(1).optional(),
  excerpt: z.string().optional(),
  content: z.string().optional(),
  coverImage: z.string().optional(),
  status: z.enum(["DRAFT", "PUBLISHED", "ARCHIVED"]).optional(),
  seoTitle: z.string().optional(),
  seoDescription: z.string().optional(),
});

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth();
  const err = requireStaff(session);
  if (err) return err;

  const { id } = await params;
  const post = await prisma.blogPost.findUnique({
    where: { id },
    include: { author: { select: { name: true } } },
  });
  if (!post) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(post);
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth();
  const err = requireStaff(session);
  if (err) return err;

  try {
    const { id } = await params;
    const body = await req.json();
    const data = updateSchema.parse(body);

    const updateData: any = { ...data };

    // Set publishedAt when first publishing
    if (data.status === "PUBLISHED") {
      const existing = await prisma.blogPost.findUnique({ where: { id } });
      if (existing && !existing.publishedAt) {
        updateData.publishedAt = new Date();
      }
    }

    const post = await prisma.blogPost.update({ where: { id }, data: updateData });
    return NextResponse.json({ success: true, post });
  } catch (error) {
    console.error("[BLOG UPDATE ERROR]", error);
    return NextResponse.json(
      { error: "Failed to update post", detail: error instanceof Error ? error.message : String(error) },
      { status: 500 }
    );
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth();
  const err = requireStaff(session);
  if (err) return err;

  const { id } = await params;
  await prisma.blogPost.delete({ where: { id } });
  return NextResponse.json({ success: true });
}
