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
function slugify(t: string) {
  return t.toLowerCase().trim().replace(/\s+/g, "-").replace(/[^\w-]+/g, "").replace(/--+/g, "-").slice(0, 80);
}

const schema = z.object({
  name: z.string().min(1),
  shortDescription: z.string().optional().default(""),
  description: z.string().optional().default(""),
  heroImage: z.string().optional().default(""),
  bestSeason: z.string().optional().default(""),
  highlights: z.array(z.string()).optional().default([]),
  isFeatured: z.boolean().optional().default(false),
  isPublished: z.boolean().optional().default(true),
  seoTitle: z.string().optional().default(""),
  seoDescription: z.string().optional().default(""),
  sortOrder: z.number().optional().default(0),
});

export async function GET(req: NextRequest) {
  const session = await auth();
  const err = guard(session); if (err) return err;
  const regions = await prisma.climbingRegion.findMany({
    include: { _count: { select: { packages: true } } },
    orderBy: { sortOrder: "asc" },
  }).catch(() => []);
  return NextResponse.json({ regions });
}

export async function POST(req: NextRequest) {
  const session = await auth();
  const err = guard(session); if (err) return err;
  try {
    const body = await req.json();
    const data = schema.parse(body);
    let slug = slugify(data.name);
    const ex = await prisma.climbingRegion.findUnique({ where: { slug } });
    if (ex) slug = `${slug}-${Date.now()}`;
    const region = await prisma.climbingRegion.create({
      data: { ...data, slug, shortDescription: data.shortDescription || null, description: data.description || null, heroImage: data.heroImage || null, bestSeason: data.bestSeason || null, seoTitle: data.seoTitle || null, seoDescription: data.seoDescription || null },
    });
    return NextResponse.json({ success: true, region });
  } catch (e) {
    if (e instanceof z.ZodError) return NextResponse.json({ error: "Validation", details: e.errors }, { status: 400 });
    return NextResponse.json({ error: String(e) }, { status: 500 });
  }
}
