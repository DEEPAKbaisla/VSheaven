"use server";

import { prisma } from "@/lib/prisma/client";

export interface RoomDB {
  name: string;
  description: string;
  image_url: string;
  price: number;
}

export async function getRooms(): Promise<RoomDB[]> {
  const rooms = await prisma.room.findMany({
    select: {
      name: true,
      description: true,
      imageUrls: true,
      price: true,
    },
    orderBy: { createdAt: "desc" },
    take: 3,
  });

  return rooms.map((room) => {
    const urls = Array.isArray(room.imageUrls) ? room.imageUrls.map(String) : [];
    return {
      name: room.name,
      description: room.description ?? "",
      image_url: urls[0] ?? "/images/room-1.png",
      price: Number(room.price),
    };
  });
}
