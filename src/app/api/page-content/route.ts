import { NextRequest, NextResponse } from "next/server";
import { getPageContent } from "@/lib/page-content";
import { normalizePageSlug } from "@/lib/page-registry";

export async function GET(req: NextRequest) {
  const slug = normalizePageSlug(req.nextUrl.searchParams.get("slug") || "/");
  const content = await getPageContent(slug);
  return NextResponse.json(content || {});
}
