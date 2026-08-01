import { prisma } from "@/lib/prisma/client";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const users = await prisma.profile.findMany({ take: 1 });
    return NextResponse.json({ success: true, userCount: users.length });
  } catch (err: any) {
    return NextResponse.json(
      {
        success: false,
        error: err.message,
        code: err.code,
        name: err.constructor?.name,
        stack: err.stack?.split("\n").slice(0, 5).join("\n"),
      },
      { status: 500 }
    );
  }
}
