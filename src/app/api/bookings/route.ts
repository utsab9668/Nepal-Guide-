import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { auth } from "@/lib/auth";
import { generateBookingReference } from "@/lib/utils";

const bookingSchema = z.object({
  fullName: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(5),
  country: z.string().optional(),
  travellers: z.number().min(1).max(50),
  startDate: z.string().optional(),
  specialRequests: z.string().optional(),
  packageId: z.string().optional(),
});

export async function POST(req: NextRequest) {
  // Require authentication
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: "You must be signed in to book a package." }, { status: 401 });
  }

  try {
    const body = await req.json();
    const data = bookingSchema.parse(body);
    const reference = generateBookingReference();

    let totalAmount = null;
    if (data.packageId) {
      const pkg = await prisma.package.findUnique({ where: { id: data.packageId } });
      if (pkg) {
        totalAmount = Number(pkg.discountedPrice || pkg.price) * data.travellers;
      }
    }

    const booking = await prisma.booking.create({
      data: {
        reference,
        fullName: data.fullName,
        email: data.email,
        phone: data.phone,
        country: data.country,
        travellers: data.travellers,
        startDate: data.startDate ? new Date(data.startDate) : null,
        specialRequests: data.specialRequests,
        packageId: data.packageId || null,
        userId: session.user.id,
        totalAmount,
        status: "PENDING",
      },
    });

    // Also create enquiry for CRM tracking
    await prisma.enquiry.create({
      data: {
        fullName: data.fullName,
        email: data.email,
        phone: data.phone,
        country: data.country,
        category: "PACKAGE",
        packageId: data.packageId || null,
        message: `Booking request for ${data.travellers} traveller(s). Reference: ${reference}. ${data.specialRequests || ""}`,
        status: "NEW",
        sourcePage: "package-booking",
        userId: session.user.id,
      },
    });

    return NextResponse.json({ success: true, reference: booking.reference, id: booking.id });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: "Invalid data", details: error.errors }, { status: 400 });
    }
    console.error("Booking error:", error);
    return NextResponse.json({ error: "Failed to create booking" }, { status: 500 });
  }
}

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const status = searchParams.get("status");
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "20");
    const where = status ? { status: status as any } : {};

    const [bookings, total] = await Promise.all([
      prisma.booking.findMany({
        where,
        include: { package: { select: { title: true, slug: true } } },
        orderBy: { createdAt: "desc" },
        skip: (page - 1) * limit,
        take: limit,
      }),
      prisma.booking.count({ where }),
    ]);

    return NextResponse.json({
      bookings,
      pagination: { page, limit, total, pages: Math.ceil(total / limit) },
    });
  } catch (error) {
    console.error("Get bookings error:", error);
    return NextResponse.json({ error: "Failed to fetch bookings" }, { status: 500 });
  }
}
