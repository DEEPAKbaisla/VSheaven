"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Eye, MoreHorizontal, Trash2, Snowflake, Sun } from "lucide-react";
import { deleteRoom, updateRoomAvailability } from "../room-actions";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useRouter } from "next/navigation";

type Room = {
  id: string;
  name: string;
  roomType: "AC" | "NON_AC";
  dayBasePrice: number;
  dayExtraHourPrice: number;
  nightBasePrice: number;
  nightExtraHourPrice: number;
  is_available: boolean;
  image_urls: string[];
};

export default function RoomsTable({ rooms }: { rooms: Room[] }) {
  const [roomToDelete, setRoomToDelete] = useState<{
    id: string;
    name: string;
  } | null>(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const router = useRouter();

  const openDeleteDialog = (room: { id: string; name: string }) => {
    setRoomToDelete(room);
    setDeleteDialogOpen(true);
  };

  const confirmDeleteRoom = async () => {
    if (!roomToDelete) return;
    const res = await deleteRoom(roomToDelete.id);
    if (res?.error) {
      alert(res.error);
      return;
    }
    setDeleteDialogOpen(false);
    setRoomToDelete(null);
  };

  const handleStatusChange = async (roomId: string, status: boolean | null) => {
    const res = await updateRoomAvailability(roomId, status);
    if (res?.error) {
      alert(res.error);
      return;
    }
    router.refresh();
  };

  const getRoomTypeBadge = (type: "AC" | "NON_AC") => (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm text-xs font-medium">
      {type === "AC" ? (
        <>
          <Snowflake className="w-3 h-3" />
          AC
        </>
      ) : (
        <>
          <Sun className="w-3 h-3" />
          Non-AC
        </>
      )}
    </span>
  );

  const formatPrice = (price: number) => `₹${price.toLocaleString()}`;

  return (
    <div className="rounded-sm border border-white/5 overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="bg-white/[0.04] border-b border-white/5 hover:bg-white/[0.04]">
            <TableHead className="text-white/60 font-medium">Name</TableHead>
            <TableHead className="text-white/60 font-medium">Type</TableHead>
            <TableHead className="text-white/60 font-medium">Day Pricing</TableHead>
            <TableHead className="text-white/60 font-medium">Night Pricing</TableHead>
            <TableHead className="text-white/60 font-medium">Image</TableHead>
            <TableHead className="text-white/60 font-medium">Status</TableHead>
            <TableHead className="text-white/60 font-medium text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rooms.length === 0 && (
            <TableRow className="border-white/5 hover:bg-transparent">
              <TableCell colSpan={7} className="text-center py-12 text-white/30">
                No rooms found
              </TableCell>
            </TableRow>
          )}

          {rooms.map((room) => (
            <TableRow
              key={room.id}
              className="border-white/5 hover:bg-white/[0.02] transition-colors">
              <TableCell className="font-medium text-white">{room.name}</TableCell>
              <TableCell>{getRoomTypeBadge(room.roomType)}</TableCell>
              <TableCell className="text-white/60">
                <div className="space-y-1 text-sm">
                  <span>Base: {formatPrice(room.dayBasePrice)} (6-8 hrs)</span>
                  <span>Extra: {formatPrice(room.dayExtraHourPrice)}/hr</span>
                </div>
              </TableCell>
              <TableCell className="text-white/60">
                <div className="space-y-1 text-sm">
                  <span>Base: {formatPrice(room.nightBasePrice)} (12 hrs)</span>
                  <span>Extra: {formatPrice(room.nightExtraHourPrice)}/hr</span>
                </div>
              </TableCell>
              <TableCell>
                {room.image_urls?.length > 0 ? (
                  <img
                    src={room.image_urls[0]}
                    alt={room.name}
                    className="h-10 w-16 object-cover rounded-sm border border-white/10"
                  />
                ) : (
                  <span className="text-white/30 text-sm">No image</span>
                )}
              </TableCell>
              <TableCell>
                <span
                  className={`px-2.5 py-1 rounded-sm text-xs font-medium ${
                    room.is_available
                      ? "bg-emerald-500/10 text-emerald-400"
                      : "bg-red-500/10 text-red-400"
                  }`}>
                  {room.is_available ? "Available" : "Unavailable"}
                </span>
              </TableCell>
              <TableCell className="text-right">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="p-0 h-8 w-8 text-white/40 hover:text-white hover:bg-white/5">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent
                    align="end"
                    className="bg-base-950 border-white/10">
                    <DropdownMenuLabel className="text-white/60">Actions</DropdownMenuLabel>
                    <DropdownMenuGroup>
                      <DropdownMenuItem
                        className="text-white/60 focus:bg-white/5 focus:text-white cursor-pointer"
                        onClick={() => router.push(`/rooms/${room.id}`)}>
                        <Eye className="mr-2 h-4 w-4" />
                        View
                      </DropdownMenuItem>
                      <DropdownMenuSeparator className="bg-white/5" />
                      <DropdownMenuLabel className="text-white/60">Status</DropdownMenuLabel>
                      {room.is_available !== true && (
                        <DropdownMenuItem
                          className="text-white/60 focus:bg-white/5 focus:text-emerald-400 cursor-pointer"
                          onClick={() => handleStatusChange(room.id, true)}>
                          Set Available
                        </DropdownMenuItem>
                      )}
                      {room.is_available !== false && (
                        <DropdownMenuItem
                          className="text-white/60 focus:bg-white/5 focus:text-red-400 cursor-pointer"
                          onClick={() => handleStatusChange(room.id, false)}>
                          Set Unavailable
                        </DropdownMenuItem>
                      )}
                    </DropdownMenuGroup>
                    <DropdownMenuGroup>
                      <DropdownMenuSeparator className="bg-white/5" />
                      <DropdownMenuItem
                        className="text-red-400 focus:bg-red-500/10 focus:text-red-400 cursor-pointer"
                        onClick={() =>
                          openDeleteDialog({ id: room.id, name: room.name })
                        }>
                        <Trash2 className="mr-2 h-4 w-4" />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuGroup>
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <Dialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <DialogContent className="bg-base-950 border-white/10">
          <DialogHeader>
            <DialogTitle className="text-white font-playfair">Delete Room</DialogTitle>
            <DialogDescription className="text-white/50">
              Are you sure you want to delete{" "}
              <span className="font-semibold text-white">
                {roomToDelete?.name}
              </span>
              ? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setDeleteDialogOpen(false)}
              className="border-white/10 text-white/60 hover:bg-white/5 hover:text-white">
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={confirmDeleteRoom}
              className="bg-red-600 hover:bg-red-700">
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
