import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { z } from "zod";

const schema = z.object({
  packageId: z.string().optional().nullable(),
  fullName: z.string().min(2, "Name is required"),
  email: z.string().email("Valid email is required"),
  phone: z.string().optional().nullable(),
  country: z.string().optional().nullable(),
  travelers: z.number().int().min(1).default(1),
  preferredDate: z.string().optional().nullable(),
  message: z.string().min(10, "Please write at least a brief message"),
  sourcePage: z.string().optional().nullable(),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const data = schema.parse(body);
    const enquiry = await prisma.climbingEnquiry.create({ data });
    return NextResponse.json({ success: true, id: enquiry.id }, { status: 201 });
  } catch (e) {
    if (e instanceof z.ZodError) {
      return NextResponse.json({ error: "Validation", details: e.errors }, { status: 400 });
    }
    return NextResponse.json({ error: "Failed to submit enquiry" }, { status: 500 });
  }
}
