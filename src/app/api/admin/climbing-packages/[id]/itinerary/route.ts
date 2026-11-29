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

const daySchema = z.object({
  dayNumber: z.number().int().min(1),
  title: z.string().min(1),
  description: z.string().min(1),
  startPoint: z.string().optional().nullable(),
  endPoint: z.string().optional().nullable(),
  startAltitude: z.number().int().optional().nullable(),
  endAltitude: z.number().int().optional().nullable(),
  walkingHours: z.string().optional().nullable(),
  distance: z.string().optional().nullable(),
  meals: z.string().optional().nullable(),
  accommodation: z.string().optional().nullable(),
  notes: z.string().optional().nullable(),
});

export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await auth();
  const err = guard(session); if (err) return err;
  const { id } = await params;
  const days = await prisma.climbingDay.findMany({
    where: { packageId: id },
    orderBy: { dayNumber: "asc" },
  });
  return NextResponse.json({ days });
}

export async function POST(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await auth();
  const err = guard(session); if (err) return err;
  const { id } = await params;
  try {
    const body = await req.json();
    const data = daySchema.parse(body);
    const day = await prisma.climbingDay.upsert({
      where: { packageId_dayNumber: { packageId: id, dayNumber: data.dayNumber } },
      create: { ...data, packageId: id },
      update: data,
    });
    return NextResponse.json({ success: true, day });
  } catch (e) {
    if (e instanceof z.ZodError) return NextResponse.json({ error: "Validation", details: e.errors }, { status: 400 });
    return NextResponse.json({ error: String(e) }, { status: 500 });
  }
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  // Bulk replace all itinerary days
  const session = await auth();
  const err = guard(session); if (err) return err;
  const { id } = await params;
  try {
    const { days } = await req.json();
    const validated = z.array(daySchema).parse(days);
    await prisma.$transaction([
      prisma.climbingDay.deleteMany({ where: { packageId: id } }),
      prisma.climbingDay.createMany({
        data: validated.map((d) => ({ ...d, packageId: id })),
      }),
    ]);
    return NextResponse.json({ success: true, count: validated.length });
  } catch (e) {
    if (e instanceof z.ZodError) return NextResponse.json({ error: "Validation", details: e.errors }, { status: 400 });
    return NextResponse.json({ error: String(e) }, { status: 500 });
  }
}
