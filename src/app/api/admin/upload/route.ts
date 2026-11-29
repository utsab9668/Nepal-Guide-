import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { writeFile, mkdir } from "fs/promises";
import path from "path";
import { prisma } from "@/lib/db";

const STAFF_ROLES = ["SUPER_ADMIN", "ADMIN", "MANAGER", "CONTENT_EDITOR"];

export async function POST(req: NextRequest) {
  // Auth check
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }
  if (!STAFF_ROLES.includes(session.user.role as string)) {
    return NextResponse.json(
      { error: `Role '${session.user.role}' is not allowed. Must be one of: ${STAFF_ROLES.join(", ")}` },
      { status: 403 }
    );
  }

  try {
    const formData = await req.formData();
    const file = formData.get("file") as File | null;
    const folder = ((formData.get("folder") as string) || "general").replace(/[^a-zA-Z0-9/_-]/g, "");

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    const allowedTypes = ["image/jpeg", "image/jpg", "image/png", "image/webp", "image/gif", "image/svg+xml"];
    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json({ error: "Only image files are allowed (JPEG, PNG, WebP, GIF, SVG)" }, { status: 400 });
    }

    if (file.size > 10 * 1024 * 1024) {
      return NextResponse.json({ error: "File size must be under 10 MB" }, { status: 400 });
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Build safe unique filename
    const ext = (file.name.split(".").pop() || "jpg").toLowerCase().replace(/[^a-z0-9]/g, "");
    const baseName = file.name
      .replace(/\.[^.]+$/, "")
      .replace(/[^a-zA-Z0-9-_]/g, "-")
      .slice(0, 40);
    const filename = `${Date.now()}-${baseName}.${ext}`;

    // Absolute path to public/uploads/{folder}
    const uploadDir = path.join(process.cwd(), "public", "uploads", folder);
    await mkdir(uploadDir, { recursive: true });

    const filePath = path.join(uploadDir, filename);
    await writeFile(filePath, buffer);

    // Public URL (served by Next.js static file serving)
    const url = `/uploads/${folder}/${filename}`;

    // Persist to Media table
    await prisma.media.create({
      data: {
        filename,
        url,
        mimeType: file.type,
        size: file.size,
        folder,
      },
    });

    return NextResponse.json({ success: true, url, filename });
  } catch (error) {
    console.error("[UPLOAD ERROR]", error);
    return NextResponse.json(
      { error: "Upload failed", detail: error instanceof Error ? error.message : String(error) },
      { status: 500 }
    );
  }
}
