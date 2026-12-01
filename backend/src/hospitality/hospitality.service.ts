import { Injectable, NotFoundException } from "@nestjs/common";
import {
  AccommodationType,
  HospitalityListingType,
  Prisma,
  VehicleType,
} from "@prisma/client";
import { PrismaService } from "../prisma/prisma.service";
import { CreateHospitalityInquiryDto } from "./dto/create-hospitality-inquiry.dto";

@Injectable()
export class HospitalityService {
  constructor(private readonly prisma: PrismaService) {}

  async findAccommodations(params: {
    search?: string;
    region?: string;
    type?: string;
  }) {
    const where: Prisma.AccommodationWhereInput = {};

    if (params.region && params.region.toLowerCase() !== "all") {
      where.region = { contains: params.region, mode: "insensitive" };
    }

    if (params.type && params.type.toLowerCase() !== "all") {
      const normalized = params.type.toUpperCase() as AccommodationType;
      if (Object.values(AccommodationType).includes(normalized)) {
        where.type = normalized;
      }
    }

    if (params.search?.trim()) {
      const term = params.search.trim();
      where.OR = [
        { name: { contains: term, mode: "insensitive" } },
        { location: { contains: term, mode: "insensitive" } },
        { region: { contains: term, mode: "insensitive" } },
        { description: { contains: term, mode: "insensitive" } },
      ];
    }

    const items = await this.prisma.accommodation.findMany({
      where,
      orderBy: [{ featured: "desc" }, { rating: "desc" }],
    });

    return items.map((item) => ({
      ...item,
      pricePerNightUSD: Number(item.pricePerNightUSD),
      rating: Number(item.rating),
    }));
  }

  async findTransports(params: {
    search?: string;
    vehicleType?: string;
    minCapacity?: number;
  }) {
    const where: Prisma.TransportOptionWhereInput = {};

    if (params.vehicleType && params.vehicleType.toLowerCase() !== "all") {
      const normalized = params.vehicleType.toUpperCase() as VehicleType;
      if (Object.values(VehicleType).includes(normalized)) {
        where.vehicleType = normalized;
      }
    }

    if (params.minCapacity && params.minCapacity > 0) {
      where.capacity = { gte: params.minCapacity };
    }

    if (params.search?.trim()) {
      const term = params.search.trim();
      where.OR = [
        { title: { contains: term, mode: "insensitive" } },
        { location: { contains: term, mode: "insensitive" } },
        { description: { contains: term, mode: "insensitive" } },
      ];
    }

    const items = await this.prisma.transportOption.findMany({
      where,
      orderBy: [{ rating: "desc" }, { capacity: "desc" }],
    });

    return items.map((item) => ({
      ...item,
      dailyRateUSD: Number(item.dailyRateUSD),
      rating: Number(item.rating),
    }));
  }

  async createInquiry(dto: CreateHospitalityInquiryDto) {
    let listingName = "";
    let unitRateUSD = 0;

    if (dto.listingType === HospitalityListingType.ACCOMMODATION) {
      const stay = await this.prisma.accommodation.findUnique({
        where: { id: dto.listingId },
      });
      if (!stay) {
        throw new NotFoundException("Accommodation listing not found");
      }
      listingName = stay.name;
      unitRateUSD = Number(stay.pricePerNightUSD);
    } else {
      const vehicle = await this.prisma.transportOption.findUnique({
        where: { id: dto.listingId },
      });
      if (!vehicle) {
        throw new NotFoundException("Transportation listing not found");
      }
      listingName = vehicle.title;
      unitRateUSD = Number(vehicle.dailyRateUSD);
    }

    const inquiry = await this.prisma.hospitalityInquiry.create({
      data: {
        listingType: dto.listingType,
        listingId: dto.listingId,
        listingName,
        travelerName: dto.travelerName,
        travelerEmail: dto.travelerEmail,
        checkInDate: new Date(dto.checkInDate),
        durationUnits: dto.durationUnits,
        guests: dto.guests,
        notes: dto.notes,
      },
    });

    return {
      message: `Reservation request sent for ${listingName}`,
      inquiry: {
        ...inquiry,
        estimatedTotalUSD: unitRateUSD * dto.durationUnits,
      },
    };
  }
}
