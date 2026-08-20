import "dotenv/config";
import { PrismaClient, Role, RoomType } from "@/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!,
});

const prisma = new PrismaClient({
  adapter,
});
async function main() {
  const admin = await prisma.profile.upsert({
    where: { email: "admin@vsheaven.com" },
    update: {},
    create: {
      email: "admin@vsheaven.com",
      role: Role.ADMIN,
    },
  });

  console.log("Seeded admin profile:", admin.id);

  const room1 = await prisma.room.upsert({
    where: { id: "9c87ef69-ec1f-41f3-85a2-15d6763d626c" },
    update: {},
    create: {
      id: "9c87ef69-ec1f-41f3-85a2-15d6763d626c",
      name: "Room 201",
      description: "best h mst tv dekho tv b h",
      roomType: RoomType.AC,
      dayBasePrice: 1200,
      dayExtraHourPrice: 100,
      nightBasePrice: 1800,
      nightExtraHourPrice: 100,
      isAvailable: true,
      imageUrls: [
        "https://gaxwnmsppxkrxrazbxxx.supabase.co/storage/v1/object/public/room-images/1769603479346-ea9a6b7b-76e1-4ecb-875f-7fc7de180b42.png",
        "https://gaxwnmsppxkrxrazbxxx.supabase.co/storage/v1/object/public/room-images/1769603485681-dc393b71-9070-494a-8546-e4748b45eca1.png",
      ],
    },
  });

  const room2 = await prisma.room.upsert({
    where: { id: "adcdbe27-7ea9-429b-8c68-88ae826cb4fa" },
    update: {},
    create: {
      id: "adcdbe27-7ea9-429b-8c68-88ae826cb4fa",
      name: "Room 202",
      description: "best h with tv and best color",
      roomType: RoomType.NON_AC,
      dayBasePrice: 800,
      dayExtraHourPrice: 50,
      nightBasePrice: 1400,
      nightExtraHourPrice: 50,
      isAvailable: true,
      imageUrls: [
        "https://gaxwnmsppxkrxrazbxxx.supabase.co/storage/v1/object/public/room-images/1769605428548-af77ba9a-cb38-4933-a809-cb6c7691f999.jpeg",
        "https://gaxwnmsppxkrxrazbxxx.supabase.co/storage/v1/object/public/room-images/1769605429459-e1b29770-1b9a-46f3-a127-826e1da3ea5d.jpeg",
        "https://gaxwnmsppxkrxrazbxxx.supabase.co/storage/v1/object/public/room-images/1769605430158-6ab907a7-10d6-4611-8c6a-d215a1f232e4.jpeg",
      ],
    },
  });

  console.log("Seeded rooms:", room1.id, room2.id);
}

main()
  .then(() => prisma.$disconnect())
  .catch((e) => {
    console.error(e);
    prisma.$disconnect();
    process.exit(1);
  });
