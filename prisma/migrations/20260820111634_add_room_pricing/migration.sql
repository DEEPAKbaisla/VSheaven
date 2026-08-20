/*
  Warnings:

  - You are about to drop the column `price` on the `rooms` table. All the data in the column will be lost.
  - Made the column `imageUrls` on table `rooms` required. This step will fail if there are existing NULL values in that column.

*/
-- CreateEnum
CREATE TYPE "RoomType" AS ENUM ('AC', 'NON_AC');

-- AlterTable
ALTER TABLE "bookings" ALTER COLUMN "id" DROP DEFAULT,
ALTER COLUMN "fromDate" SET DATA TYPE TIMESTAMP(3),
ALTER COLUMN "toDate" SET DATA TYPE TIMESTAMP(3),
ALTER COLUMN "createdAt" SET DATA TYPE TIMESTAMP(3);

-- AlterTable
ALTER TABLE "profiles" ADD COLUMN     "fullName" TEXT,
ADD COLUMN     "image" TEXT,
ADD COLUMN     "passwordHash" TEXT,
ALTER COLUMN "id" DROP DEFAULT,
ALTER COLUMN "createdAt" SET DATA TYPE TIMESTAMP(3);

-- AlterTable
ALTER TABLE "rooms" DROP COLUMN "price",
ADD COLUMN     "dayBasePrice" DECIMAL(65,30) NOT NULL DEFAULT 1200,
ADD COLUMN     "dayExtraHourPrice" DECIMAL(65,30) NOT NULL DEFAULT 100,
ADD COLUMN     "nightBasePrice" DECIMAL(65,30) NOT NULL DEFAULT 1800,
ADD COLUMN     "nightExtraHourPrice" DECIMAL(65,30) NOT NULL DEFAULT 50,
ADD COLUMN     "roomType" "RoomType" NOT NULL DEFAULT 'AC',
ALTER COLUMN "id" DROP DEFAULT,
ALTER COLUMN "imageUrls" SET NOT NULL,
ALTER COLUMN "imageUrls" DROP DEFAULT,
ALTER COLUMN "createdAt" SET DATA TYPE TIMESTAMP(3);
