import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { z } from "zod";
import { pageContentKey, normalizePageSlug } from "@/lib/page-registry";

const STAFF_ROLES = ["SUPER_ADMIN", "ADMIN", "MANAGER", "CONTENT_EDITOR"];

const schema = z.object({
  pageSlug: z.string().min(1),
  heading: z.string().optional(),
  subheading: z.string().optional(),
  body: z.string().optional(),
  heroImage: z.string().optional(),
  galleryImages: z.array(z.string()).optional(),
});

export async function GET(req: NextRequest) {
  const session = await auth();
  if (!session?.user || !STAFF_ROLES.includes(session.user.role)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const slugParam = req.nextUrl.searchParams.get("slug");
  if (slugParam) {
    const key = pageContentKey(normalizePageSlug(slugParam));
    const record = await prisma.siteSetting.findUnique({ where: { key } });
    return NextResponse.json((record?.value as object) || {});
  }

  const records = await prisma.siteSetting.findMany({
    where: { key: { startsWith: "page_photos_" } },
  });

  const pages: Record<string, unknown> = {};
  for (const r of records) {
    const slug = r.key.replace("page_photos_", "");
    pages[slug] = r.value;
  }

  return NextResponse.json(pages);
}

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session?.user || !STAFF_ROLES.includes(session.user.role)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const data = schema.parse(body);
    const pageSlug = normalizePageSlug(data.pageSlug);
    const key = pageContentKey(pageSlug);

    const newValue = {
      heading: data.heading || "",
      subheading: data.subheading || "",
      body: data.body || "",
      heroImage: data.heroImage || "",
      galleryImages: data.galleryImages || [],
    };

    await prisma.siteSetting.upsert({
      where: { key },
      update: { value: newValue },
      create: { key, value: newValue },
    });

    return NextResponse.json({ success: true, value: newValue });
  } catch (error) {
    console.error("Page photos error:", error);
    return NextResponse.json({ error: "Failed to save" }, { status: 500 });
  }
}
