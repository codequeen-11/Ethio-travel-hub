/*
  Warnings:

  - You are about to drop the `TourInclusion` table. If the table is not empty, all the data it contains will be lost.
  - A unique constraint covering the columns `[tourId,day]` on the table `TourItinerary` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `updatedAt` to the `TourItinerary` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "TourInclusion" DROP CONSTRAINT "TourInclusion_tourId_fkey";

-- AlterTable
ALTER TABLE "TourItinerary" ADD COLUMN     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "updatedAt" TIMESTAMP(3) NOT NULL;

-- DropTable
DROP TABLE "TourInclusion";

-- CreateTable
CREATE TABLE "TourIncludedItem" (
    "id" TEXT NOT NULL,
    "item" TEXT NOT NULL,
    "tourId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "TourIncludedItem_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TourExcludedItem" (
    "id" TEXT NOT NULL,
    "item" TEXT NOT NULL,
    "tourId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "TourExcludedItem_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "TourIncludedItem_tourId_idx" ON "TourIncludedItem"("tourId");

-- CreateIndex
CREATE INDEX "TourExcludedItem_tourId_idx" ON "TourExcludedItem"("tourId");

-- CreateIndex
CREATE UNIQUE INDEX "TourItinerary_tourId_day_key" ON "TourItinerary"("tourId", "day");

-- AddForeignKey
ALTER TABLE "TourIncludedItem" ADD CONSTRAINT "TourIncludedItem_tourId_fkey" FOREIGN KEY ("tourId") REFERENCES "Tour"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TourExcludedItem" ADD CONSTRAINT "TourExcludedItem_tourId_fkey" FOREIGN KEY ("tourId") REFERENCES "Tour"("id") ON DELETE CASCADE ON UPDATE CASCADE;
