"use server";

import { prisma } from "@/lib/prisma/client";

export interface RoomDB {
  id: string;
  name: string;
  description: string;
  image_urls: string[];
  price: number;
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
      imageUrls: true,
      price: true,
    },
    orderBy: { createdAt: "desc" },
  });

  return rooms.map((room) => ({
    id: room.id,
    name: room.name,
    description: room.description ?? "",
    image_urls: parseImageUrls(room.imageUrls),
    price: Number(room.price),
  }));
}

export async function getRoomById(id: string): Promise<RoomDB | null> {
  const room = await prisma.room.findUnique({
    where: { id },
    select: {
      id: true,
      name: true,
      description: true,
      imageUrls: true,
      price: true,
    },
  });

  if (!room) return null;

  return {
    id: room.id,
    name: room.name,
    description: room.description ?? "",
    image_urls: parseImageUrls(room.imageUrls),
    price: Number(room.price),
  };
}
