"use server";

import { auth } from "@/auth";
import { ADMIN_EMAIL } from "@/lib/constants";
import { prisma } from "@/lib/prisma/client";
import { revalidatePath } from "next/cache";
import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

async function requireAdmin() {
  const session = await auth();
  const isAdmin = session?.user?.role === "ADMIN" || session?.user?.email === ADMIN_EMAIL;
  if (!isAdmin) {
    throw new Error("Unauthorized: admin access required");
  }
  return session;
}

async function uploadToCloudinary(file: File, folder: string = "vsheaven/rooms"): Promise<string> {
  const buffer = Buffer.from(await file.arrayBuffer());
  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder,
        resource_type: "image",
        transformation: [
          { quality: "auto:good" },
          { fetch_format: "auto" },
        ],
      },
      (error, result) => {
        if (error) reject(error);
        else resolve(result?.secure_url || "");
      }
    );
    uploadStream.end(buffer);
  });
}

async function deleteFromCloudinary(urls: string[]) {
  for (const url of urls) {
    try {
      // Cloudinary URL format: https://res.cloudinary.com/<cloud_name>/image/upload/v<version>/<folder>/<public_id>.<ext>
      // or with transformations: https://res.cloudinary.com/<cloud_name>/image/upload/<transformations>/v<version>/<folder>/<public_id>.<ext>
      const urlParts = url.split("/");
      const uploadIndex = urlParts.findIndex(part => part === "upload");
      if (uploadIndex === -1) continue;
      
      // Get everything after "upload" (skip version if present)
      let pathParts = urlParts.slice(uploadIndex + 1);
      if (pathParts[0]?.startsWith("v") && /^v\d+$/.test(pathParts[0])) {
        pathParts = pathParts.slice(1);
      }
      
      // Join path parts and remove file extension
      const publicIdWithExt = pathParts.join("/");
      const publicId = publicIdWithExt.replace(/\.[^/.]+$/, "");
      
      if (publicId) {
        await cloudinary.uploader.destroy(publicId);
      }
    } catch (error) {
      console.error("Failed to delete from Cloudinary:", error);
    }
  }
}

export async function addRoom(formData: FormData) {
  try {
    await requireAdmin();

    const name = formData.get("name") as string;
    const description = formData.get("description") as string;
    const roomType = formData.get("roomType") as "AC" | "NON_AC";
    const dayBasePrice = formData.get("dayBasePrice") as string;
    const dayExtraHourPrice = formData.get("dayExtraHourPrice") as string;
    const nightBasePrice = formData.get("nightBasePrice") as string;
    const nightExtraHourPrice = formData.get("nightExtraHourPrice") as string;
    const imageCount = Number(formData.get("image_count")) || 0;

    if (!name || !roomType || !dayBasePrice || !dayExtraHourPrice || !nightBasePrice || !nightExtraHourPrice || imageCount === 0) {
      return { error: "All fields including pricing and at least one image are required" };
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
    for (const file of imageFiles) {
      const url = await uploadToCloudinary(file);
      imageUrls.push(url);
    }

    await prisma.room.create({
      data: {
        name,
        description,
        roomType,
        dayBasePrice: Number(dayBasePrice),
        dayExtraHourPrice: Number(dayExtraHourPrice),
        nightBasePrice: Number(nightBasePrice),
        nightExtraHourPrice: Number(nightExtraHourPrice),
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
    await deleteFromCloudinary(urls);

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
