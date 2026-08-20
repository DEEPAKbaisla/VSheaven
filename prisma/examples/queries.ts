import { prisma } from "@/lib/prisma/client";
import { RoomType } from "@/generated/prisma/client";

// ── Create Room ──────────────────────────────────────────────────────────
async function createRoom() {
  return prisma.room.create({
    data: {
      name: "Deluxe Suite",
      description: "Spacious room with ocean view",
      roomType: RoomType.AC,
      dayBasePrice: 1200,
      dayExtraHourPrice: 100,
      nightBasePrice: 1800,
      nightExtraHourPrice: 100,
      isAvailable: true,
      imageUrls: [
        "https://example.com/img1.jpg",
        "https://example.com/img2.jpg",
      ],
    },
  });
}

// ── Get All Available Rooms ─────────────────────────────────────────────
async function getAvailableRooms() {
  return prisma.room.findMany({
    where: { isAvailable: true },
    orderBy: { createdAt: "desc" },
  });
}

// ── Create Booking ──────────────────────────────────────────────────────
async function createBooking(roomId: string, userId: string) {
  const room = await prisma.room.findUniqueOrThrow({ where: { id: roomId } });
  // Use day base price as default for booking calculation
  const totalAmount = Number(room.dayBasePrice);
  const paidAmount = totalAmount;
  const remainingAmount = totalAmount - paidAmount;

  return prisma.booking.create({
    data: {
      roomId,
      userId,
      guestName: "John Doe",
      mobile: "+919876543210",
      fromDate: new Date("2026-02-01"),
      toDate: new Date("2026-02-03"),
      totalAmount,
      paidAmount,
      remainingAmount,
      paymentType: "credit_card",
      paymentStatus: "paid",
      bookingStatus: "confirmed",
      transactionId: "txn_abc123",
    },
  });
}

// ── Get Bookings with Room and User Details ────────────────────────────
async function getBookingsWithDetails() {
  return prisma.booking.findMany({
    include: {
      room: true,
      profile: {
        select: { id: true, email: true, role: true },
      },
    },
    orderBy: { createdAt: "desc" },
  });
}
