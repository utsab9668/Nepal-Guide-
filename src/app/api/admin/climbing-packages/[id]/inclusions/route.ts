import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { z } from "zod";

const STAFF = ["SUPER_ADMIN", "ADMIN", "MANAGER", "CONTENT_EDITOR"];
function guard(s: any) {
  if (!s?.user) return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  if (!STAFF.includes(s.user.role)) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  return null;
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await auth();
  const err = guard(session); if (err) return err;
  const { id } = await params;
  try {
    const { inclusions, exclusions } = await req.json();
    await prisma.$transaction([
      prisma.climbingInclusion.deleteMany({ where: { packageId: id } }),
      prisma.climbingExclusion.deleteMany({ where: { packageId: id } }),
      prisma.climbingInclusion.createMany({ data: (inclusions as string[]).map((item, i) => ({ item, packageId: id, sortOrder: i })) }),
      prisma.climbingExclusion.createMany({ data: (exclusions as string[]).map((item, i) => ({ item, packageId: id, sortOrder: i })) }),
    ]);
    return NextResponse.json({ success: true });
  } catch (e) {
    return NextResponse.json({ error: String(e) }, { status: 500 });
  }
}
