-- CreateTable
CREATE TABLE "Guide" (
    "id" TEXT NOT NULL,
    "fullName" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "bio" TEXT NOT NULL,
    "region" TEXT NOT NULL,
    "languages" TEXT[],
    "specialties" TEXT[],
    "yearsExperience" INTEGER NOT NULL,
    "dailyRateUSD" DECIMAL(10,2) NOT NULL,
    "avatarUrl" TEXT,
    "verified" BOOLEAN NOT NULL DEFAULT true,
    "rating" DECIMAL(2,1) NOT NULL DEFAULT 4.8,
    "reviewCount" INTEGER NOT NULL DEFAULT 0,
    "licenseNumber" TEXT,
    "phone" TEXT,
    "email" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Guide_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "GuideInquiry" (
    "id" TEXT NOT NULL,
    "guideId" TEXT NOT NULL,
    "travelerName" TEXT NOT NULL,
    "travelerEmail" TEXT NOT NULL,
    "preferredDate" TIMESTAMP(3) NOT NULL,
    "days" INTEGER NOT NULL DEFAULT 1,
    "groupSize" INTEGER NOT NULL DEFAULT 1,
    "message" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'PENDING',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "GuideInquiry_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Guide_slug_key" ON "Guide"("slug");

-- CreateIndex
CREATE INDEX "Guide_region_idx" ON "Guide"("region");

-- CreateIndex
CREATE INDEX "Guide_verified_idx" ON "Guide"("verified");

-- CreateIndex
CREATE INDEX "GuideInquiry_guideId_idx" ON "GuideInquiry"("guideId");

-- AddForeignKey
ALTER TABLE "GuideInquiry" ADD CONSTRAINT "GuideInquiry_guideId_fkey" FOREIGN KEY ("guideId") REFERENCES "Guide"("id") ON DELETE CASCADE ON UPDATE CASCADE;
