// // import {
// //   Injectable,
// //   NotFoundException,
// // } from "@nestjs/common";

// // import { PrismaService } from "../prisma/prisma.service";

// // @Injectable()
// // export class ToursService {
// //   constructor(private readonly prisma: PrismaService) {}

// //   async findAll() {
// //     return this.prisma.tour.findMany({
// //       include: {
// //         agency: {
// //           select: {
// //             id: true,
// //             name: true,
// //           },
// //         },
// //       },
// //       orderBy: {
// //         createdAt: "desc",
// //       },
// //     });
// //   }

// //   async findOne(id: string) {
// //     const tour = await this.prisma.tour.findUnique({
// //       where: { id },
// //       include: {
// //         agency: {
// //           select: {
// //             id: true,
// //             name: true,
// //             description: true,
// //             location: true,
// //           },
// //         },
// //       },
// //     });

// //     if (!tour) {
// //       throw new NotFoundException("Tour not found");
// //     }

// //     return tour;
// //   }
// // }

// import {
//   Injectable,
//   NotFoundException,
// } from "@nestjs/common";

// import { PrismaService } from "../prisma/prisma.service";

// interface FindToursOptions {
//   search?: string;
//   destination?: string;
//   page?: number;
//   limit?: number;
// }

// @Injectable()
// export class ToursService {
//   constructor(private readonly prisma: PrismaService) {}

//   async findAll(options: FindToursOptions = {}) {
//     const {
//       search,
//       destination,
//       page = 1,
//       limit = 12,
//     } = options;

//     const safePage = Math.max(1, page);
//     const safeLimit = Math.min(Math.max(1, limit), 50);
//     const skip = (safePage - 1) * safeLimit;

//     const where = {
//       ...(destination
//         ? {
//             destination: {
//               contains: destination,
//               mode: "insensitive" as const,
//             },
//           }
//         : {}),

//       ...(search
//         ? {
//             OR: [
//               {
//                 title: {
//                   contains: search,
//                   mode: "insensitive" as const,
//                 },
//               },
//               {
//                 description: {
//                   contains: search,
//                   mode: "insensitive" as const,
//                 },
//               },
//               {
//                 destination: {
//                   contains: search,
//                   mode: "insensitive" as const,
//                 },
//               },
//             ],
//           }
//         : {}),
//     };

//     const [tours, total] = await Promise.all([
//       this.prisma.tour.findMany({
//         where,
//         include: {
//           agency: {
//             select: {
//               id: true,
//               name: true,
//               location: true,
//             },
//           },
//         },
//         orderBy: {
//           createdAt: "desc",
//         },
//         skip,
//         take: safeLimit,
//       }),

//       this.prisma.tour.count({ where }),
//     ]);

//     return {
//       data: tours,
//       pagination: {
//         page: safePage,
//         limit: safeLimit,
//         total,
//         totalPages: Math.ceil(total / safeLimit),
//       },
//     };
//   }

//   async findOne(id: string) {
//     const tour = await this.prisma.tour.findUnique({
//       where: { id },
//       include: {
//         agency: {
//           select: {
//             id: true,
//             name: true,
//             description: true,
//             location: true,
//             phone: true,
//             email: true,
//           },
//         },
//       },
//     });

//     if (!tour) {
//       throw new NotFoundException("Tour not found");
//     }

//     return tour;
//   }
// }

import {
  Injectable,
  NotFoundException,
  BadGatewayException,
  BadRequestException,
  ConflictException,
} from "@nestjs/common";

import {
  Prisma,
  TourCategory,
} from "@prisma/client";
import { PrismaService } from "../prisma/prisma.service";
import { CreateTourDto } from "./dto/create-tour.dto";
import { UpdateTourDto } from "./dto/update-tour.dto";
interface FindToursOptions {
  search?: string;
  destination?: string;
  category?: string;
  page?: number;
  limit?: number;
}

@Injectable()
export class ToursService {
  constructor(private readonly prisma: PrismaService) {}

  /**
   * Get all tours with search, filters and pagination.
   */
  async findAll(options: FindToursOptions = {}) {
    const {
      search,
      destination,
      category,
      page = 1,
      limit = 12,
    } = options;

    const safePage = Math.max(1, page);

    const safeLimit = Math.min(
      Math.max(1, limit),
      50,
    );

    const skip = (safePage - 1) * safeLimit;

   
     const where: Prisma.TourWhereInput = {};

  if (destination) {
    where.destination = {
      contains: destination,
      mode: "insensitive",
    };
  }

  if (category) {
    const normalizedCategory =
      category.toUpperCase() as TourCategory;

    const validCategories =
      Object.values(TourCategory);

    if (!validCategories.includes(normalizedCategory)) {
      throw new BadRequestException(
        `Invalid category. Allowed values: ${validCategories.join(", ")}`,
      );
    }

    where.category = normalizedCategory;
  }

  if (search) {
    where.OR = [
      {
        title: {
          contains: search,
          mode: "insensitive",
        },
      },
      {
        description: {
          contains: search,
          mode: "insensitive",
        },
      },
      {
        destination: {
          contains: search,
          mode: "insensitive",
        },
      },
    ];
  }

    const [tours, total] = await Promise.all([
      this.prisma.tour.findMany({
        where,
        include: {
          agency: {
            select: {
              id: true,
              name: true,
              description: true,
              location: true,
              phone: true,
              email: true,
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
        orderBy: {
          createdAt: "desc",
        },
        skip,
        take: safeLimit,
      }),

      this.prisma.tour.count({
        where,
      }),
    ]);

    return {
      data: tours.map((tour) => ({
        ...tour,
        price: Number(tour.price),
        duration: tour.durationDays,
        image: tour.imageUrl,
      })),

      pagination: {
        page: safePage,
        limit: safeLimit,
        total,
        totalPages: Math.ceil(total / safeLimit),
      },
    };
  }

  /**
   * Get one tour by UUID or slug.
   */
  async findOne(idOrSlug: string) {
    const tour = await this.prisma.tour.findFirst({
      where: {
        OR: [
          {
            id: idOrSlug,
          },
          {
            slug: idOrSlug,
          },
        ],
      },

      include: {
        agency: {
          select: {
            id: true,
            name: true,
            description: true,
            location: true,
            phone: true,
            email: true,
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

    if (!tour) {
      throw new NotFoundException("Tour not found");
    }

    return {
      ...tour,
      price: Number(tour.price),
      duration: tour.durationDays,
      image: tour.imageUrl,
    };
  }

  /**
   * Create a tour.
   */
  // async create(data: any) {
  //   const tour = await this.prisma.tour.create({
  //     data,
  //   });

  //   return {
  //     ...tour,
  //     price: Number(tour.price),
  //   };
  // }

  /**
   * Update a tour.
   */
  // async update(id: string, data: any) {
  //   const existingTour = await this.prisma.tour.findUnique({
  //     where: { id },
  //   });

  //   if (!existingTour) {
  //     throw new NotFoundException("Tour not found");
  //   }

  //   const tour = await this.prisma.tour.update({
  //     where: { id },
  //     data,
  //   });

  //   return {
  //     ...tour,
  //     price: Number(tour.price),
  //   };
  // }

  /**
   * Delete a tour.
   */
  // async remove(id: string) {
  //   const existingTour = await this.prisma.tour.findUnique({
  //     where: { id },
  //   });

  //   if (!existingTour) {
  //     throw new NotFoundException("Tour not found");
  //   }

  //   await this.prisma.tour.delete({
  //     where: { id },
  //   });

  //   return {
  //     message: "Tour deleted successfully",
  //   };
  // }

 async create(agencyId: string, createTourDto: CreateTourDto) {
  const agency = await this.getAgencyByOwnerId(agencyId);
  const existingTour = await this.prisma.tour.findUnique({
    where: {
      slug: createTourDto.slug,
    },
  });

  if (existingTour) {
    throw new ConflictException('A tour with this slug already exists');
  }

  const {
    itinerary,
    includedItems,
    excludedItems,
    ...tourData
  } = createTourDto;

  return this.prisma.tour.create({
    data: {
      ...tourData,
      agencyId: agency.id,

      itinerary: itinerary?.length
        ? {
            create: itinerary.map((item) => ({
              day: item.day,
              title: item.title,
              description: item.description,
            })),
          }
        : undefined,

      includedItems: includedItems?.length
        ? {
            create: includedItems.map((item) => ({
              item,
            })),
          }
        : undefined,

      excludedItems: excludedItems?.length
        ? {
            create: excludedItems.map((item) => ({
              item,
            })),
          }
        : undefined,
    },

    include: {
      agency: {
        select: {
          id: true,
          name: true,
          location: true,
        },
      },
      itinerary: {
        orderBy: {
          day: 'asc',
        },
      },
      includedItems: true,
      excludedItems: true,
    },
  });
}  

async update(
  id: string,
  ownerId: string,

  // agencyId: string,
  updateTourDto: UpdateTourDto,
) {
  const agency = await this.getAgencyByOwnerId(ownerId);
  const tour = await this.prisma.tour.findUnique({
    where: { id },
  });

  if (!tour || tour.agencyId !== agency.id) {
    throw new NotFoundException('Tour not found');
  }

  if (tour.agencyId !== agency.id) {
    throw new NotFoundException('Tour not found');
  }

  const {
    itinerary,
    includedItems,
    excludedItems,
    ...tourData
  } = updateTourDto;

  if (tourData.slug && tourData.slug !== tour.slug) {
    const existingSlug = await this.prisma.tour.findUnique({
      where: {
        slug: tourData.slug,
      },
    });

    if (existingSlug) {
      throw new ConflictException(
        'A tour with this slug already exists',
      );
    }
  }

  return this.prisma.$transaction(async (tx) => {
    if (itinerary !== undefined) {
      await tx.tourItinerary.deleteMany({
        where: {
          tourId: id,
        },
      });
    }

    if (includedItems !== undefined) {
      await tx.tourIncludedItem.deleteMany({
        where: {
          tourId: id,
        },
      });
    }

    if (excludedItems !== undefined) {
      await tx.tourExcludedItem.deleteMany({
        where: {
          tourId: id,
        },
      });
    }

    return tx.tour.update({
      where: {
        id,
      },

      data: {
        ...tourData,

        ...(itinerary !== undefined
          ? {
              itinerary: {
                create: itinerary.map((item) => ({
                  day: item.day,
                  title: item.title,
                  description: item.description,
                })),
              },
            }
          : {}),

        ...(includedItems !== undefined
          ? {
              includedItems: {
                create: includedItems.map((item) => ({
                  item,
                })),
              },
            }
          : {}),

        ...(excludedItems !== undefined
          ? {
              excludedItems: {
                create: excludedItems.map((item) => ({
                  item,
                })),
              },
            }
          : {}),
      },

      include: {
        agency: {
          select: {
            id: true,
            name: true,
            location: true,
          },
        },
        itinerary: {
          orderBy: {
            day: 'asc',
          },
        },
        includedItems: true,
        excludedItems: true,
      },
    });
  });
}

async remove(id: string, ownerId: string) {
  const agency = await this.getAgencyByOwnerId(ownerId);
  const tour = await this.prisma.tour.findUnique({
    where: { id },
  });

  if (!tour || tour.agencyId !== agency.id) {
    throw new NotFoundException('Tour not found');
  }

  await this.prisma.tour.delete({
    where: { id },
  });

  return {
    message: 'Tour deleted successfully',
  };
}

private async getAgencyByOwnerId(ownerId: string) {
  const agency = await this.prisma.agency.findUnique({
    where: {
      ownerId,
    },
  });

  if (!agency) {
    throw new NotFoundException(
      'Agency profile not found for this user',
    );
  }

  return agency;
}
}