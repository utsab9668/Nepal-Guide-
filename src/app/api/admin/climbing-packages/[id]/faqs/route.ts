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

const faqSchema = z.object({ question: z.string().min(1), answer: z.string().min(1) });

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await auth();
  const err = guard(session); if (err) return err;
  const { id } = await params;
  try {
    const { faqs } = await req.json();
    const validated = z.array(faqSchema).parse(faqs);
    await prisma.$transaction([
      prisma.climbingFAQ.deleteMany({ where: { packageId: id } }),
      prisma.climbingFAQ.createMany({ data: validated.map((f, i) => ({ ...f, packageId: id, sortOrder: i })) }),
    ]);
    return NextResponse.json({ success: true });
  } catch (e) {
    if (e instanceof z.ZodError) return NextResponse.json({ error: "Validation", details: e.errors }, { status: 400 });
    return NextResponse.json({ error: String(e) }, { status: 500 });
  }
}
