-- AlterTable
ALTER TABLE "Tour" ADD COLUMN     "category" TEXT NOT NULL DEFAULT 'Adventure',
ADD COLUMN     "featured" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "rating" DECIMAL(2,1) NOT NULL DEFAULT 0,
ADD COLUMN     "reviews" INTEGER NOT NULL DEFAULT 0;

-- CreateIndex
CREATE INDEX "Tour_category_idx" ON "Tour"("category");

-- CreateIndex
CREATE INDEX "Tour_featured_idx" ON "Tour"("featured");
