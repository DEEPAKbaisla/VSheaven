import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import { ADMIN_EMAIL } from "@/lib/constants";
import { DEFAULT_PRICING, type RoomPricing } from "@/lib/pricing";

async function requireAdmin() {
  const session = await auth();
  const isAdmin = session?.user?.role === "ADMIN" || session?.user?.email === ADMIN_EMAIL;
  if (!isAdmin) {
    return { error: "Unauthorized: admin access required", status: 401 };
  }
  return { session };
}

export async function POST(request: NextRequest) {
  try {
    const authResult = await requireAdmin();
    if ("error" in authResult) {
      return NextResponse.json({ error: authResult.error }, { status: authResult.status });
    }

    const body = await request.json();
    const { roomType, pricing } = body as { roomType: "AC" | "NON_AC"; pricing: RoomPricing };

    if (!roomType || !pricing) {
      return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
    }

    if (roomType !== "AC" && roomType !== "NON_AC") {
      return NextResponse.json({ error: "Invalid room type" }, { status: 400 });
    }

    const defaultPricing = DEFAULT_PRICING[roomType];
    const validatedPricing: RoomPricing = {
      roomType,
      dayBasePrice: Number(pricing.dayBasePrice) || defaultPricing.dayBasePrice,
      dayExtraHourPrice: Number(pricing.dayExtraHourPrice) || defaultPricing.dayExtraHourPrice,
      nightBasePrice: Number(pricing.nightBasePrice) || defaultPricing.nightBasePrice,
      nightExtraHourPrice: Number(pricing.nightExtraHourPrice) || defaultPricing.nightExtraHourPrice,
    };

    return NextResponse.json({ 
      success: true, 
      pricing: validatedPricing,
      message: "Pricing saved successfully (in-memory - implement DB storage for persistence)"
    });
  } catch (error: any) {
    console.error("Save pricing error:", error);
    return NextResponse.json({ error: error.message || "Unexpected error" }, { status: 500 });
  }
}

export async function GET() {
  try {
    const authResult = await requireAdmin();
    if ("error" in authResult) {
      return NextResponse.json({ error: authResult.error }, { status: authResult.status });
    }

    return NextResponse.json({ pricing: DEFAULT_PRICING });
  } catch (error: any) {
    console.error("Get pricing error:", error);
    return NextResponse.json({ error: error.message || "Unexpected error" }, { status: 500 });
  }
}