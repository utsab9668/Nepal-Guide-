import { prisma } from "@/lib/db";

export interface PageContent {
  heroImage?: string;
  galleryImages?: string[];
  heading?: string;
  subheading?: string;
  intro?: string;
  bodyText?: string; // for pages like About, Contact etc.
  customSections?: { title: string; text: string; image?: string }[];
}

/**
 * Load admin-saved content for a page by its slug key.
 * Returns empty object if nothing has been saved yet.
 */
export async function getPageContent(pageSlug: string): Promise<PageContent> {
  try {
    const record = await prisma.siteSetting.findUnique({
      where: { key: `page_content_${pageSlug}` },
    });
    return (record?.value as PageContent) || {};
  } catch {
    return {};
  }
}
