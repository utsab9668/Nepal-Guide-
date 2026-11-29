import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { z } from "zod";

const STAFF_ROLES = ["SUPER_ADMIN", "ADMIN", "MANAGER", "CONTENT_EDITOR"];

const schema = z.object({
  pageSlug: z.string().min(1),
  heroImage: z.string().optional(),
  galleryImages: z.array(z.string()).optional(),
  heading: z.string().optional(),
  subheading: z.string().optional(),
  intro: z.string().optional(),
  bodyText: z.string().optional(),
  customSections: z
    .array(
      z.object({
        title: z.string(),
        text: z.string(),
        image: z.string().optional(),
      })
    )
    .optional(),
});

export async function GET(req: NextRequest) {
  const session = await auth();
  if (!session?.user || !STAFF_ROLES.includes(session.user.role)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { searchParams } = new URL(req.url);
  const pageSlug = searchParams.get("slug");
  if (!pageSlug) return NextResponse.json({ error: "slug required" }, { status: 400 });

  const record = await prisma.siteSetting.findUnique({
    where: { key: `page_content_${pageSlug}` },
  });
  return NextResponse.json(record?.value || {});
}

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session?.user || !STAFF_ROLES.includes(session.user.role)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const { pageSlug, ...rest } = schema.parse(body);
    const key = `page_content_${pageSlug}`;

    // Merge with existing — only overwrite fields that were sent
    const existing = await prisma.siteSetting.findUnique({ where: { key } });
    const current: any = (existing?.value as any) || {};

    // Build merged value — undefined values don't overwrite existing
    const merged: any = { ...current };
    for (const [k, v] of Object.entries(rest)) {
      if (v !== undefined) merged[k] = v;
    }

    await prisma.siteSetting.upsert({
      where: { key },
      update: { value: merged },
      create: { key, value: merged },
    });

    return NextResponse.json({ success: true, value: merged });
  } catch (error) {
    console.error("Page content save error:", error);
    return NextResponse.json({ error: "Failed to save" }, { status: 500 });
  }
}
