import {
  Injectable,
  NotFoundException,
} from "@nestjs/common";

import { PrismaService } from "../prisma/prisma.service";
import { UpdateAgencyDto } from "./dto/update-agency.dto";

@Injectable()
export class AgencyService {
  constructor(
    private readonly prisma: PrismaService,
  ) {}

  async getProfile(ownerId: string) {
    const agency = await this.prisma.agency.findUnique({
      where: {
        ownerId,
      },
      include: {
        _count: {
          select: {
            tours: true,
          },
        },
      },
    });

    if (!agency) {
      throw new NotFoundException(
        "Agency profile not found",
      );
    }

    return agency;
  }

  async updateProfile(
    ownerId: string,
    updateAgencyDto: UpdateAgencyDto,
  ) {
    const agency = await this.prisma.agency.findUnique({
      where: {
        ownerId,
      },
    });

    if (!agency) {
      throw new NotFoundException(
        "Agency profile not found",
      );
    }

    return this.prisma.agency.update({
      where: {
        id: agency.id,
      },
      data: updateAgencyDto,
    });
  }

  async getDashboard(ownerId: string) {
    const agency = await this.prisma.agency.findUnique({
      where: {
        ownerId,
      },
      select: {
        id: true,
        name: true,
        description: true,
        location: true,
        _count: {
          select: {
            tours: true,
          },
        },
      },
    });

    if (!agency) {
      throw new NotFoundException(
        "Agency profile not found",
      );
    }

    const [
      totalBookings,
      pendingBookings,
      confirmedBookings,
      recentBookings,
    ] = await Promise.all([
      this.prisma.booking.count({
        where: {
          tour: {
            agencyId: agency.id,
          },
        },
      }),

      this.prisma.booking.count({
        where: {
          status: "PENDING",
          tour: {
            agencyId: agency.id,
          },
        },
      }),

      this.prisma.booking.count({
        where: {
          status: "CONFIRMED",
          tour: {
            agencyId: agency.id,
          },
        },
      }),

      this.prisma.booking.findMany({
        where: {
          tour: {
            agencyId: agency.id,
          },
        },
        orderBy: {
          createdAt: "desc",
        },
        take: 5,
        include: {
          traveler: {
            select: {
              id: true,
              fullName: true,
              email: true,
            },
          },
          tour: {
            select: {
              id: true,
              title: true,
            },
          },
        },
      }),
    ]);

    return {
      agency,
      stats: {
        totalTours: agency._count.tours,
        totalBookings,
        pendingBookings,
        confirmedBookings,
      },
      recentBookings,
    };
  }

  async getMyTours(ownerId: string) {
    const agency = await this.prisma.agency.findUnique({
      where: {
        ownerId,
      },
    });

    if (!agency) {
      throw new NotFoundException(
        "Agency profile not found",
      );
    }

    return this.prisma.tour.findMany({
      where: {
        agencyId: agency.id,
      },
      orderBy: {
        createdAt: "desc",
      },
      include: {
        _count: {
          select: {
            bookings: true,
          },
        },
        itinerary: {
          orderBy: {
            day: "asc",
          },
        },
        includedItems: true,
        excludedItems: true,
      },
    });
  }
}