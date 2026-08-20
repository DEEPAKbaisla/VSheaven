"use server";

import { prisma } from "@/lib/prisma/client";

export interface RoomDB {
  name: string;
  description: string;
  roomType: "AC" | "NON_AC";
  dayBasePrice: number;
  dayExtraHourPrice: number;
  nightBasePrice: number;
  nightExtraHourPrice: number;
  image_url: string;
}

export async function getRooms(): Promise<RoomDB[]> {
  const rooms = await prisma.room.findMany({
    select: {
      name: true,
      description: true,
      roomType: true,
      dayBasePrice: true,
      dayExtraHourPrice: true,
      nightBasePrice: true,
      nightExtraHourPrice: true,
      imageUrls: true,
    },
    orderBy: { createdAt: "desc" },
    take: 3,
  });

  return rooms.map((room) => {
    const urls = Array.isArray(room.imageUrls) ? room.imageUrls.map(String) : [];
    return {
      name: room.name,
      description: room.description ?? "",
      roomType: room.roomType,
      dayBasePrice: Number(room.dayBasePrice),
      dayExtraHourPrice: Number(room.dayExtraHourPrice),
      nightBasePrice: Number(room.nightBasePrice),
      nightExtraHourPrice: Number(room.nightExtraHourPrice),
      image_url: urls[0] ?? "/images/room-1.png",
    };
  });
}
