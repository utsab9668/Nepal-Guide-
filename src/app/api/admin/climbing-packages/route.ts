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
  return t.toLowerCase().trim().replace(/\s+/g, "-").replace(/[^\w-]+/g, "").replace(/--+/g, "-").slice(0, 100);
}

const schema = z.object({
  title: z.string().min(1),
  regionId: z.string().optional().nullable(),
  shortDescription: z.string().optional().nullable(),
  overview: z.string().optional().nullable(),
  heroImage: z.string().optional().nullable(),
  badge: z.string().optional().nullable(),
  duration: z.number().int().min(1),
  maxAltitude: z.number().int().optional().nullable(),
  startAltitude: z.number().int().optional().nullable(),
  summitAltitude: z.number().int().optional().nullable(),
  baseCampAltitude: z.number().int().optional().nullable(),
  highCampAltitude: z.number().int().optional().nullable(),
  difficulty: z.enum(["EASY","MODERATE","CHALLENGING","VERY_CHALLENGING","EXTREME"]).default("MODERATE"),
  price: z.string().optional().nullable(),
  priceUSD: z.number().optional().nullable(),
  groupSizeMin: z.number().int().default(1),
  groupSizeMax: z.number().int().default(12),
  startPoint: z.string().optional().nullable(),
  endPoint: z.string().optional().nullable(),
  accommodation: z.string().optional().nullable(),
  transportation: z.string().optional().nullable(),
  bestSeason: z.string().optional().nullable(),
  climbingGrade: z.string().optional().nullable(),
  permitRequired: z.string().optional().nullable(),
  highlights: z.array(z.string()).default([]),
  isFeatured: z.boolean().default(false),
  isPublished: z.boolean().default(false),
  isDraft: z.boolean().default(true),
  hasUnverifiedData: z.boolean().default(false),
  verificationNotes: z.string().optional().nullable(),
  seoTitle: z.string().optional().nullable(),
  seoDescription: z.string().optional().nullable(),
  sortOrder: z.number().int().default(0),
});

export async function GET(req: NextRequest) {
  const session = await auth();
  const err = guard(session); if (err) return err;
  const { searchParams } = new URL(req.url);
  const regionId = searchParams.get("regionId");
  const packages = await prisma.climbingPackage.findMany({
    where: regionId ? { regionId } : undefined,
    include: {
      region: { select: { name: true, slug: true } },
      _count: { select: { itineraryDays: true, climbingEnquiries: true } },
    },
    orderBy: [{ regionId: "asc" }, { sortOrder: "asc" }, { title: "asc" }],
  }).catch(() => []);
  return NextResponse.json({ packages });
}

export async function POST(req: NextRequest) {
  const session = await auth();
  const err = guard(session); if (err) return err;
  try {
    const body = await req.json();
    const data = schema.parse(body);
    let slug = slugify(data.title);
    const ex = await prisma.climbingPackage.findUnique({ where: { slug } });
    if (ex) slug = `${slug}-${Date.now()}`;
    const pkg = await prisma.climbingPackage.create({ data: { ...data, slug } });
    return NextResponse.json({ success: true, package: pkg }, { status: 201 });
  } catch (e) {
    if (e instanceof z.ZodError) return NextResponse.json({ error: "Validation", details: e.errors }, { status: 400 });
    return NextResponse.json({ error: String(e) }, { status: 500 });
  }
}
