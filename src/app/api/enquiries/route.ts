import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";

const enquirySchema = z.object({
  fullName: z.string().min(2),
  email: z.string().email(),
  phone: z.string().optional(),
  country: z.string().optional(),
  category: z.enum(["GENERAL", "PACKAGE", "CUSTOM_ITINERARY", "GROUP_BOOKING", "CORPORATE", "PARTNERSHIP"]).default("GENERAL"),
  packageId: z.string().optional(),
  message: z.string().min(10),
  sourcePage: z.string().optional(),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const data = enquirySchema.parse(body);

    const enquiry = await prisma.enquiry.create({
      data: {
        fullName: data.fullName,
        email: data.email,
        phone: data.phone,
        country: data.country,
        category: data.category,
        packageId: data.packageId || null,
        message: data.message,
        sourcePage: data.sourcePage,
        status: "NEW",
      },
    });

    return NextResponse.json({ success: true, id: enquiry.id });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: "Invalid data", details: error.errors }, { status: 400 });
    }
    console.error("Enquiry error:", error);
    return NextResponse.json({ error: "Failed to submit enquiry" }, { status: 500 });
  }
}
