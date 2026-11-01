/*
  Warnings:

  - You are about to drop the column `reviews` on the `Tour` table. All the data in the column will be lost.
  - The `category` column on the `Tour` table would be dropped and recreated. This will lead to data loss if there is data in the column.

*/
-- CreateEnum
CREATE TYPE "TourCategory" AS ENUM ('CULTURE', 'ADVENTURE', 'NATURE', 'WILDLIFE', 'HISTORY');

-- AlterTable
ALTER TABLE "Tour" DROP COLUMN "reviews",
ADD COLUMN     "difficulty" TEXT,
ADD COLUMN     "groupSize" TEXT,
ADD COLUMN     "location" TEXT,
ADD COLUMN     "longDescription" TEXT,
ADD COLUMN     "reviewCount" INTEGER NOT NULL DEFAULT 0,
DROP COLUMN "category",
ADD COLUMN     "category" "TourCategory" NOT NULL DEFAULT 'CULTURE';

-- CreateTable
CREATE TABLE "TourItinerary" (
    "id" TEXT NOT NULL,
    "tourId" TEXT NOT NULL,
    "day" INTEGER NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT NOT NULL,

    CONSTRAINT "TourItinerary_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TourInclusion" (
    "id" TEXT NOT NULL,
    "tourId" TEXT NOT NULL,
    "item" TEXT NOT NULL,

    CONSTRAINT "TourInclusion_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "TourItinerary_tourId_idx" ON "TourItinerary"("tourId");

-- CreateIndex
CREATE INDEX "TourInclusion_tourId_idx" ON "TourInclusion"("tourId");

-- CreateIndex
CREATE INDEX "Tour_category_idx" ON "Tour"("category");

-- AddForeignKey
ALTER TABLE "TourItinerary" ADD CONSTRAINT "TourItinerary_tourId_fkey" FOREIGN KEY ("tourId") REFERENCES "Tour"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TourInclusion" ADD CONSTRAINT "TourInclusion_tourId_fkey" FOREIGN KEY ("tourId") REFERENCES "Tour"("id") ON DELETE CASCADE ON UPDATE CASCADE;
