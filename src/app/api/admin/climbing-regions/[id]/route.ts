import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { z } from "zod";

const STAFF = ["SUPER_ADMIN", "ADMIN", "MANAGER", "CONTENT_EDITOR"];
function guard(session: any) {
  if (!session?.user) return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  if (!STAFF.includes(session.user.role)) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  return null;
}

const schema = z.object({
  name: z.string().min(1).optional(),
  shortDescription: z.string().optional(),
  description: z.string().optional(),
  heroImage: z.string().optional(),
  bestSeason: z.string().optional(),
  highlights: z.array(z.string()).optional(),
  isFeatured: z.boolean().optional(),
  isPublished: z.boolean().optional(),
  seoTitle: z.string().optional(),
  seoDescription: z.string().optional(),
  sortOrder: z.number().optional(),
});

export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await auth();
  const err = guard(session); if (err) return err;
  const { id } = await params;
  const region = await prisma.climbingRegion.findUnique({
    where: { id },
    include: { packages: { orderBy: { sortOrder: "asc" }, select: { id: true, title: true, slug: true, isPublished: true, isDraft: true, duration: true, price: true } } },
  });
  if (!region) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ region });
}

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await auth();
  const err = guard(session); if (err) return err;
  const { id } = await params;
  try {
    const body = await req.json();
    const data = schema.parse(body);
    const region = await prisma.climbingRegion.update({ where: { id }, data });
    return NextResponse.json({ success: true, region });
  } catch (e) {
    if (e instanceof z.ZodError) return NextResponse.json({ error: "Validation", details: e.errors }, { status: 400 });
    return NextResponse.json({ error: String(e) }, { status: 500 });
  }
}

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await auth();
  const err = guard(session); if (err) return err;
  const { id } = await params;
  await prisma.climbingRegion.delete({ where: { id } });
  return NextResponse.json({ success: true });
}
