import { Injectable, NotFoundException } from "@nestjs/common";
import { Prisma } from "@prisma/client";
import { PrismaService } from "../prisma/prisma.service";
import { CreateGuideInquiryDto } from "./dto/create-guide-inquiry.dto";

export interface FindGuidesOptions {
  search?: string;
  region?: string;
  language?: string;
}

@Injectable()
export class GuidesService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(options: FindGuidesOptions = {}) {
    const { search, region, language } = options;

    const where: Prisma.GuideWhereInput = {};

    if (region && region.toLowerCase() !== "all") {
      where.region = {
        contains: region,
        mode: "insensitive",
      };
    }

    if (language && language.toLowerCase() !== "all") {
      where.languages = {
        has: language,
      };
    }

    if (search && search.trim()) {
      const term = search.trim();
      where.OR = [
        { fullName: { contains: term, mode: "insensitive" } },
        { bio: { contains: term, mode: "insensitive" } },
        { region: { contains: term, mode: "insensitive" } },
      ];
    }

    const guides = await this.prisma.guide.findMany({
      where,
      orderBy: [{ rating: "desc" }, { yearsExperience: "desc" }],
    });

    return guides.map((guide) => ({
      ...guide,
      dailyRateUSD: Number(guide.dailyRateUSD),
      rating: Number(guide.rating),
    }));
  }

  async findOne(idOrSlug: string) {
    const guide = await this.prisma.guide.findFirst({
      where: {
        OR: [{ id: idOrSlug }, { slug: idOrSlug }],
      },
    });

    if (!guide) {
      throw new NotFoundException("Local guide not found");
    }

    return {
      ...guide,
      dailyRateUSD: Number(guide.dailyRateUSD),
      rating: Number(guide.rating),
    };
  }

  async createInquiry(guideIdOrSlug: string, dto: CreateGuideInquiryDto) {
    const guide = await this.prisma.guide.findFirst({
      where: {
        OR: [{ id: guideIdOrSlug }, { slug: guideIdOrSlug }],
      },
    });

    if (!guide) {
      throw new NotFoundException("Local guide not found");
    }

    const inquiry = await this.prisma.guideInquiry.create({
      data: {
        guideId: guide.id,
        travelerName: dto.travelerName,
        travelerEmail: dto.travelerEmail,
        preferredDate: new Date(dto.preferredDate),
        days: dto.days,
        groupSize: dto.groupSize,
        message: dto.message,
      },
      include: {
        guide: {
          select: {
            id: true,
            fullName: true,
            region: true,
            dailyRateUSD: true,
          },
        },
      },
    });

    return {
      message: `Inquiry sent to ${guide.fullName}`,
      inquiry: {
        ...inquiry,
        estimatedTotalUSD: Number(guide.dailyRateUSD) * dto.days,
      },
    };
  }
}
