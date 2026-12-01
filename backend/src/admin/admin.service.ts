import { Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { UserStatus } from "@prisma/client";

@Injectable()
export class AdminService {
  constructor(private readonly prisma: PrismaService) {}

  async getStats() {
    const [
      totalUsers,
      totalAgencies,
      totalTours,
      totalBookings,
      pendingBookings,
      confirmedBookings,
      allBookings,
      recentBookings,
      recentUsers,
    ] = await Promise.all([
      this.prisma.user.count(),
      this.prisma.agency.count(),
      this.prisma.tour.count(),
      this.prisma.booking.count(),
      this.prisma.booking.count({ where: { status: "PENDING" } }),
      this.prisma.booking.count({ where: { status: "CONFIRMED" } }),
      this.prisma.booking.findMany({ select: { totalAmount: true } }),
      this.prisma.booking.findMany({
        take: 6,
        orderBy: { createdAt: "desc" },
        include: {
          traveler: { select: { id: true, fullName: true, email: true } },
          tour: { select: { id: true, title: true, destination: true } },
        },
      }),
      this.prisma.user.findMany({
        take: 6,
        orderBy: { createdAt: "desc" },
        select: {
          id: true,
          fullName: true,
          email: true,
          role: true,
          status: true,
          createdAt: true,
        },
      }),
    ]);

    const totalRevenueUSD = allBookings.reduce(
      (sum, b) => sum + Number(b.totalAmount || 0),
      0,
    );

    return {
      kpis: {
        totalUsers,
        totalAgencies,
        totalTours,
        totalBookings,
        pendingBookings,
        confirmedBookings,
        totalRevenueUSD,
      },
      recentBookings,
      recentUsers,
    };
  }

  async getAgencies() {
    const agencies = await this.prisma.agency.findMany({
      orderBy: { createdAt: "desc" },
      include: {
        owner: {
          select: {
            id: true,
            fullName: true,
            email: true,
            status: true,
          },
        },
        _count: {
          select: {
            tours: true,
          },
        },
        tours: {
          select: {
            _count: {
              select: {
                bookings: true,
              },
            },
          },
        },
      },
    });

    return agencies.map((agency) => {
      const totalBookings = agency.tours.reduce(
        (sum, t) => sum + t._count.bookings,
        0,
      );
      const { tours, ...rest } = agency;
      return {
        ...rest,
        totalBookings,
      };
    });
  }

  async getUsers() {
    return this.prisma.user.findMany({
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        fullName: true,
        email: true,
        role: true,
        status: true,
        createdAt: true,
        _count: {
          select: {
            bookings: true,
          },
        },
      },
    });
  }

  async updateUserStatus(userId: string, status: UserStatus) {
    const user = await this.prisma.user.findUnique({ where: { id: userId } });
    if (!user) throw new NotFoundException("User not found");

    return this.prisma.user.update({
      where: { id: userId },
      data: { status },
      select: {
        id: true,
        fullName: true,
        email: true,
        role: true,
        status: true,
      },
    });
  }

  async getTours() {
    return this.prisma.tour.findMany({
      orderBy: { createdAt: "desc" },
      include: {
        agency: {
          select: {
            id: true,
            name: true,
            location: true,
          },
        },
        _count: {
          select: {
            bookings: true,
            reviews: true,
          },
        },
      },
    });
  }

  async toggleTourFeature(tourId: string) {
    const tour = await this.prisma.tour.findUnique({ where: { id: tourId } });
    if (!tour) throw new NotFoundException("Tour not found");

    return this.prisma.tour.update({
      where: { id: tourId },
      data: { featured: !tour.featured },
      select: {
        id: true,
        title: true,
        featured: true,
      },
    });
  }

  async deleteTour(tourId: string) {
    const tour = await this.prisma.tour.findUnique({ where: { id: tourId } });
    if (!tour) throw new NotFoundException("Tour not found");

    await this.prisma.tour.delete({ where: { id: tourId } });
    return { message: "Tour removed by administrator" };
  }
}
