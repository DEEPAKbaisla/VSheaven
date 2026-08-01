"use server";

import { auth } from "@/auth";
import { ADMIN_EMAIL } from "@/lib/constants";
import { prisma } from "@/lib/prisma/client";
import { revalidatePath } from "next/cache";
import { writeFile, mkdir, unlink } from "fs/promises";
import path from "path";

const UPLOAD_DIR = "public/uploads/rooms";

async function requireAdmin() {
  const session = await auth();
  const isAdmin = session?.user?.role === "ADMIN" || session?.user?.email === ADMIN_EMAIL;
  if (!isAdmin) {
    throw new Error("Unauthorized: admin access required");
  }
  return session;
}

export async function addRoom(formData: FormData) {
  try {
    await requireAdmin();

    const name = formData.get("name") as string;
    const description = formData.get("description") as string;
    const price = formData.get("price") as string;
    const imageCount = Number(formData.get("image_count")) || 0;

    if (!name || !price || imageCount === 0) {
      return { error: "Name, price and at least one image are required" };
    }

    const imageFiles: File[] = [];
    for (let i = 0; i < imageCount; i++) {
      const file = formData.get(`image_${i}`) as File | null;
      if (file && file.size > 0) {
        imageFiles.push(file);
      }
    }

    if (imageFiles.length === 0) {
      return { error: "No valid images found" };
    }

    const imageUrls: string[] = [];
    const uploadDir = path.join(process.cwd(), UPLOAD_DIR);
    await mkdir(uploadDir, { recursive: true });

    for (const file of imageFiles) {
      const ext = file.name.split(".").pop();
      const fileName = `${Date.now()}-${crypto.randomUUID()}.${ext}`;
      const filePath = path.join(uploadDir, fileName);
      const buffer = Buffer.from(await file.arrayBuffer());
      await writeFile(filePath, buffer);
      imageUrls.push(`/uploads/rooms/${fileName}`);
    }

    await prisma.room.create({
      data: {
        name,
        description,
        price: Number(price),
        imageUrls: imageUrls,
        isAvailable: true,
      },
    });

    revalidatePath("/", "layout");
    revalidatePath("/admin");

    return { success: true };
  } catch (error: any) {
    console.error("addRoom error:", error);
    return { error: error.message || "Unexpected error" };
  }
}

export async function deleteRoom(roomId: string) {
  try {
    await requireAdmin();

    const room = await prisma.room.findUnique({
      where: { id: roomId },
      select: { imageUrls: true },
    });

    if (!room) {
      return { error: "Room not found" };
    }

    await prisma.room.delete({
      where: { id: roomId },
    });

    const urls = (room.imageUrls as string[]) ?? [];
    for (const url of urls) {
      const filePath = path.join(process.cwd(), "public", url);
      try {
        await unlink(filePath);
      } catch {
      }
    }

    revalidatePath("/", "layout");
    revalidatePath("/admin");

    return { success: true };
  } catch (error: any) {
    console.error("deleteRoom error:", error);
    return { error: error.message || "Unexpected error" };
  }
}

export async function updateRoomAvailability(
  roomId: string,
  status: boolean | null
) {
  try {
    await requireAdmin();

    await prisma.room.update({
      where: { id: roomId },
      data: { isAvailable: status ?? false },
    });

    revalidatePath("/", "layout");
    revalidatePath("/admin");

    return { success: true };
  } catch (error: any) {
    console.error("updateRoomAvailability error:", error);
    return { error: error.message || "Unexpected error" };
  }
}
