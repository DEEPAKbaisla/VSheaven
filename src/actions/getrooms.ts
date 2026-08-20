"use server";

import { prisma } from "@/lib/prisma/client";

export interface RoomDB {
  id: string;
  name: string;
  description: string;
  roomType: "AC" | "NON_AC";
  dayBasePrice: number;
  dayExtraHourPrice: number;
  nightBasePrice: number;
  nightExtraHourPrice: number;
  image_urls: string[];
}

function parseImageUrls(value: unknown): string[] {
  if (Array.isArray(value)) return value.map(String);
  if (typeof value === "string") {
    try {
      const parsed = JSON.parse(value);
      if (Array.isArray(parsed)) return parsed.map(String);
    } catch {}
    return [value];
  }
  return [];
}

export async function getAllRooms(): Promise<RoomDB[]> {
  const rooms = await prisma.room.findMany({
    select: {
      id: true,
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
  });

  return rooms.map((room) => ({
    id: room.id,
    name: room.name,
    description: room.description ?? "",
    roomType: room.roomType,
    dayBasePrice: Number(room.dayBasePrice),
    dayExtraHourPrice: Number(room.dayExtraHourPrice),
    nightBasePrice: Number(room.nightBasePrice),
    nightExtraHourPrice: Number(room.nightExtraHourPrice),
    image_urls: parseImageUrls(room.imageUrls),
  }));
}

export async function getRoomById(id: string): Promise<RoomDB | null> {
  const room = await prisma.room.findUnique({
    where: { id },
    select: {
      id: true,
      name: true,
      description: true,
      roomType: true,
      dayBasePrice: true,
      dayExtraHourPrice: true,
      nightBasePrice: true,
      nightExtraHourPrice: true,
      imageUrls: true,
    },
  });

  if (!room) return null;

  return {
    id: room.id,
    name: room.name,
    description: room.description ?? "",
    roomType: room.roomType,
    dayBasePrice: Number(room.dayBasePrice),
    dayExtraHourPrice: Number(room.dayExtraHourPrice),
    nightBasePrice: Number(room.nightBasePrice),
    nightExtraHourPrice: Number(room.nightExtraHourPrice),
    image_urls: parseImageUrls(room.imageUrls),
  };
}
