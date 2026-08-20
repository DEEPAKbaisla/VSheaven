import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/getUser";
import { ADMIN_EMAIL } from "@/lib/constants";
import { prisma } from "@/lib/prisma/client";
import RoomsTable from "./RoomsTable";
import Link from "next/link";
import { Plus } from "lucide-react";

export default async function AdminRoomsPage() {
  const currentUser = await getCurrentUser();
  if (!currentUser || (currentUser.role !== "ADMIN" && currentUser.user.email !== ADMIN_EMAIL)) {
    redirect(currentUser ? "/" : "/signin");
  }

  const rooms = await prisma.room.findMany({
    select: {
      id: true,
      name: true,
      roomType: true,
      dayBasePrice: true,
      dayExtraHourPrice: true,
      nightBasePrice: true,
      nightExtraHourPrice: true,
      isAvailable: true,
      imageUrls: true,
      createdAt: true,
    },
    orderBy: { createdAt: "desc" },
  });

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

  const mappedRooms = rooms.map((room) => ({
    id: room.id,
    name: room.name,
    roomType: room.roomType,
    dayBasePrice: Number(room.dayBasePrice),
    dayExtraHourPrice: Number(room.dayExtraHourPrice),
    nightBasePrice: Number(room.nightBasePrice),
    nightExtraHourPrice: Number(room.nightExtraHourPrice),
    is_available: room.isAvailable,
    image_urls: parseImageUrls(room.imageUrls),
    created_at: room.createdAt,
  }));

  return (
    <div className="p-6 md:p-8">
      <div className="mb-6">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-accent/20 bg-accent/5 mb-4">
          <div className="w-1.5 h-1.5 rounded-full bg-accent" />
          <span className="text-accent uppercase tracking-[0.35em] text-[10px] font-medium">
            Manage
          </span>
        </div>
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-playfair text-white">Rooms</h1>
            <p className="text-white/40 mt-1 font-light">
              {mappedRooms.length} room{mappedRooms.length !== 1 ? "s" : ""} total
            </p>
          </div>
          <Link
            href="/admin/rooms/new"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-accent hover:bg-accent-dark text-white text-sm font-medium tracking-wide rounded-sm transition-all duration-200">
            <Plus className="w-4 h-4" />
            Add Room
          </Link>
        </div>
      </div>
      <RoomsTable rooms={mappedRooms || []} />
    </div>
  );
}
