import { prisma } from "@/lib/db";

export interface PagePhotos {
  heroImage?: string;
  galleryImages?: string[];
}

/**
 * Load admin-uploaded photos for a page by its slug key.
 * Returns empty object if nothing has been saved yet.
 */
export async function getPagePhotos(pageSlug: string): Promise<PagePhotos> {
  try {
    const record = await prisma.siteSetting.findUnique({
      where: { key: `page_photos_${pageSlug}` },
    });
    return (record?.value as PagePhotos) || {};
  } catch {
    return {};
  }
}
