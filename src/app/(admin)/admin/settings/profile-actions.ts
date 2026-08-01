"use server";

import { auth } from "@/auth";
import { ADMIN_EMAIL } from "@/lib/constants";
import { prisma } from "@/lib/prisma/client";
import { revalidatePath } from "next/cache";

export async function updateUserRole(
  userId: string,
  role: "ADMIN" | "USER"
) {
  const session = await auth();
  const isAdmin = session?.user?.role === "ADMIN" || session?.user?.email === ADMIN_EMAIL;
  if (!isAdmin) {
    return { error: "Unauthorized: admin access required" };
  }

  try {
    await prisma.profile.update({
      where: { id: userId },
      data: { role },
    });

    revalidatePath("/admin/settings");
    return { success: true };
  } catch (error: any) {
    console.error("updateUserRole error:", error);
    return { error: error.message || "Unexpected error" };
  }
}
