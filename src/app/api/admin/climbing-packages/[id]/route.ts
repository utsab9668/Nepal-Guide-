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

export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await auth();
  const err = guard(session); if (err) return err;
  const { id } = await params;
  const pkg = await prisma.climbingPackage.findUnique({
    where: { id },
    include: {
      region: true,
      images: { orderBy: { sortOrder: "asc" } },
      itineraryDays: { orderBy: { dayNumber: "asc" } },
      inclusions: { orderBy: { sortOrder: "asc" } },
      exclusions: { orderBy: { sortOrder: "asc" } },
      faqs: { orderBy: { sortOrder: "asc" } },
      equipment: { orderBy: { sortOrder: "asc" } },
      departures: true,
    },
  });
  if (!pkg) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ package: pkg });
}

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await auth();
  const err = guard(session); if (err) return err;
  const { id } = await params;
  try {
    const body = await req.json();
    // Allow partial updates — only update provided fields
    const pkg = await prisma.climbingPackage.update({ where: { id }, data: body });
    return NextResponse.json({ success: true, package: pkg });
  } catch (e) {
    return NextResponse.json({ error: String(e) }, { status: 500 });
  }
}

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await auth();
  const err = guard(session); if (err) return err;
  const { id } = await params;
  await prisma.climbingPackage.delete({ where: { id } });
  return NextResponse.json({ success: true });
}
