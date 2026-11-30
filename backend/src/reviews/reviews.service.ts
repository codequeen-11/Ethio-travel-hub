import {
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { CreateReviewDto } from "./dto/create-review.dto";

@Injectable()
export class ReviewsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(
    tourIdOrSlug: string,
    userId: string,
    dto: CreateReviewDto,
  ) {
    const tour = await this.prisma.tour.findFirst({
      where: {
        OR: [{ id: tourIdOrSlug }, { slug: tourIdOrSlug }],
      },
    });

    if (!tour) {
      throw new NotFoundException("Tour not found");
    }

    const review = await this.prisma.review.create({
      data: {
        tourId: tour.id,
        userId,
        rating: dto.rating,
        comment: dto.comment,
      },
      include: {
        user: {
          select: {
            id: true,
            fullName: true,
          },
        },
      },
    });

    // Recalculate average rating & review count for the tour
    const agg = await this.prisma.review.aggregate({
      where: {
        tourId: tour.id,
      },
      _avg: {
        rating: true,
      },
      _count: {
        rating: true,
      },
    });

    const avgRating = agg._avg.rating ? Number(agg._avg.rating.toFixed(1)) : 0;
    const reviewCount = agg._count.rating || 0;

    await this.prisma.tour.update({
      where: {
        id: tour.id,
      },
      data: {
        rating: avgRating,
        reviewCount,
      },
    });

    return {
      review,
      tourStats: {
        rating: avgRating,
        reviewCount,
      },
    };
  }

  async findByTour(tourIdOrSlug: string) {
    const tour = await this.prisma.tour.findFirst({
      where: {
        OR: [{ id: tourIdOrSlug }, { slug: tourIdOrSlug }],
      },
    });

    if (!tour) {
      throw new NotFoundException("Tour not found");
    }

    return this.prisma.review.findMany({
      where: {
        tourId: tour.id,
      },
      orderBy: {
        createdAt: "desc",
      },
      include: {
        user: {
          select: {
            id: true,
            fullName: true,
          },
        },
      },
    });
  }
}
