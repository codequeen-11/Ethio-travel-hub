-- CreateEnum
CREATE TYPE "AccommodationType" AS ENUM ('ECO_LODGE', 'BOUTIQUE_HOTEL', 'RESORT', 'GUESTHOUSE');

-- CreateEnum
CREATE TYPE "VehicleType" AS ENUM ('FOUR_BY_FOUR', 'MINIBUS', 'AIRPORT_SHUTTLE', 'SUV');

-- CreateEnum
CREATE TYPE "HospitalityListingType" AS ENUM ('ACCOMMODATION', 'TRANSPORT');

-- CreateTable
CREATE TABLE "Accommodation" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "type" "AccommodationType" NOT NULL,
    "location" TEXT NOT NULL,
    "region" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "pricePerNightUSD" DECIMAL(10,2) NOT NULL,
    "rating" DECIMAL(2,1) NOT NULL DEFAULT 4.8,
    "reviewCount" INTEGER NOT NULL DEFAULT 0,
    "amenities" TEXT[],
    "imageUrl" TEXT,
    "featured" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Accommodation_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TransportOption" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "vehicleType" "VehicleType" NOT NULL,
    "location" TEXT NOT NULL,
    "capacity" INTEGER NOT NULL,
    "includesDriver" BOOLEAN NOT NULL DEFAULT true,
    "description" TEXT NOT NULL,
    "dailyRateUSD" DECIMAL(10,2) NOT NULL,
    "features" TEXT[],
    "imageUrl" TEXT,
    "rating" DECIMAL(2,1) NOT NULL DEFAULT 4.8,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "TransportOption_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "HospitalityInquiry" (
    "id" TEXT NOT NULL,
    "listingType" "HospitalityListingType" NOT NULL,
    "listingId" TEXT NOT NULL,
    "listingName" TEXT NOT NULL,
    "travelerName" TEXT NOT NULL,
    "travelerEmail" TEXT NOT NULL,
    "checkInDate" TIMESTAMP(3) NOT NULL,
    "durationUnits" INTEGER NOT NULL DEFAULT 1,
    "guests" INTEGER NOT NULL DEFAULT 1,
    "notes" TEXT,
    "status" TEXT NOT NULL DEFAULT 'PENDING',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "HospitalityInquiry_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Accommodation_slug_key" ON "Accommodation"("slug");

-- CreateIndex
CREATE INDEX "Accommodation_region_idx" ON "Accommodation"("region");

-- CreateIndex
CREATE INDEX "Accommodation_type_idx" ON "Accommodation"("type");

-- CreateIndex
CREATE UNIQUE INDEX "TransportOption_slug_key" ON "TransportOption"("slug");

-- CreateIndex
CREATE INDEX "TransportOption_vehicleType_idx" ON "TransportOption"("vehicleType");

-- CreateIndex
CREATE INDEX "HospitalityInquiry_listingType_listingId_idx" ON "HospitalityInquiry"("listingType", "listingId");
