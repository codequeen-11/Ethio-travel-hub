import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from "@nestjs/common";

import { PrismaService } from "../prisma/prisma.service";
import { CreateBookingDto } from "./dto/create-booking.dto";
import { UpdateBookingStatusDto } from "./dto/update-booking-status.dto";
@Injectable()
export class BookingsService {
  constructor(
    private readonly prisma: PrismaService,
  ) {}

  async create(
    travelerId: string,
    createBookingDto: CreateBookingDto,
  ) {
    const { tourId, travelDate, travelers, paymentStatus } =
      createBookingDto;

    // Check that the tour exists
    const tour = await this.prisma.tour.findUnique({
      where: {
        id: tourId,
      },
    });

    if (!tour) {
      throw new NotFoundException("Tour not found");
    }

    // Calculate total amount
    const totalAmount = Number(tour.price) * travelers;

    // Generate booking number
    const bookingNumber =
      `ETH-${Date.now()}-${Math.floor(
        Math.random() * 10000,
      )}`;

    const booking = await this.prisma.booking.create({
      data: {
        bookingNumber,
        travelerId,
        tourId,

        travelDate: new Date(travelDate),
        travelers,

        totalAmount,

        status: "PENDING",
        paymentStatus: paymentStatus || "PENDING",
      },

      include: {
        tour: {
          select: {
            id: true,
            title: true,
            destination: true,
            imageUrl: true,
            durationDays: true,
            price: true,
          },
        },

        traveler: {
          select: {
            id: true,
            fullName: true,
            email: true,
          },
        },
      },
    });

    return {
      message: "Booking created successfully",
      booking,
    };
  }
  
 async findMyBookings(travelerId: string) {
  return this.prisma.booking.findMany({
    where: {
      travelerId,
    },

    include: {
      tour: {
        select: {
          id: true,
          title: true,
          slug: true,
          destination: true,
          imageUrl: true,
          durationDays: true,
          price: true,
        },
      },
    },

    orderBy: {
      createdAt: "desc",
    },
  });
}

async findAgencyBookings(ownerId: string) {
  const agency = await this.prisma.agency.findUnique({
    where: {
      ownerId,
    },
  });

  if (!agency) {
    throw new NotFoundException("Agency not found");
  }

  return this.prisma.booking.findMany({
    where: {
      tour: {
        agencyId: agency.id,
      },
    },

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
          slug: true,
          destination: true,
          // travelDate: false,
          imageUrl: true,
          durationDays: true,
          // price: true,
        },
      },
    },

    orderBy: {
      createdAt: "desc",
    },
  });
} 

async findOne(
  travelerId: string,
  bookingId: string,
) {
  const booking = await this.prisma.booking.findFirst({
    where: {
      id: bookingId,
      travelerId,
    },

    include: {
      traveler: {
        select: {
          id: true,
          fullName: true,
          email: true,
        },
      },

      tour: {
        include: {
          agency: {
            select: {
              id: true,
              name: true,
              email: true,
              phone: true,
              location: true,
            },
          },
        },
      },
    },
  });

  if (!booking) {
    throw new NotFoundException(
      "Booking not found",
    );
  }

  return booking;
}
async cancel(
  travelerId: string,
  bookingId: string,
) {
  const booking = await this.prisma.booking.findFirst({
    where: {
      id: bookingId,
      travelerId,
    },
  });

  if (!booking) {
    throw new NotFoundException(
      "Booking not found",
    );
  }

  if (booking.status === "CANCELLED") {
    return {
      message: "Booking is already cancelled",
      booking,
    };
  }

  const updatedBooking =
    await this.prisma.booking.update({
      where: {
        id: bookingId,
      },

      data: {
        status: "CANCELLED",
      },

      include: {
        tour: {
          select: {
            id: true,
            title: true,
            destination: true,
            imageUrl: true,
          },
        },
      },
    });

  return {
    message: "Booking cancelled successfully",
    booking: updatedBooking,
  };
}

async updateStatus(
  bookingId: string,
  ownerId: string,
  dto: UpdateBookingStatusDto,
) {
  const agency = await this.prisma.agency.findUnique({
    where: {
      ownerId,
    },
  });

  if (!agency) {
    throw new NotFoundException("Agency not found");
  }

  const booking = await this.prisma.booking.findUnique({
    where: {
      id: bookingId,
    },

    include: {
      tour: true,
    },
  });

  if (!booking) {
    throw new NotFoundException("Booking not found");
  }

  if (booking.tour.agencyId !== agency.id) {
    throw new BadRequestException(
      "You are not allowed to manage this booking",
    );
  }

  return this.prisma.booking.update({
    where: {
      id: bookingId,
    },

    data: {
      status: dto.status,
    },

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
          destination: true,
          imageUrl: true,
        },
      },
    },
  });
}
}