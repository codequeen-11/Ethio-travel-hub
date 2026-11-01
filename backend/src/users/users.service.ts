// import { Injectable } from "@nestjs/common";
// import { PrismaService } from "../prisma/prisma.service";

// @Injectable()
// export class UsersService {
//   constructor(private readonly prisma: PrismaService) {}

//   async findByEmail(email: string) {
//     return this.prisma.user.findUnique({
//       where: { email },
//     });
//   }

//   async findById(id: string) {
//     return this.prisma.user.findUnique({
//       where: { id },
//       select: {
//         id: true,
//         fullName: true,
//         email: true,
//         role: true,
//         status: true,
//         createdAt: true,
//         updatedAt: true,
//       },
//     });
//   }

//   async createUser(data: {
//     fullName: string;
//     email: string;
//     passwordHash: string;
//     role: "TRAVELER" | "AGENCY";
//   }) {
//     return this.prisma.user.create({
//       data,
//       select: {
//         id: true,
//         fullName: true,
//         email: true,
//         role: true,
//         status: true,
//         createdAt: true,
//         // updatedAt: true,
//       },
//     });
//   },

//  if (user.role === "AGENCY") {
//       await tx.agency.create({
//         data: {
//           name: `${user.fullName}'s Travel Agency`,
//           ownerId: user.id,
//         },
//       });
//     }

//     return user;
//   });
  
// }

import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}

  async findByEmail(email: string) {
    return this.prisma.user.findUnique({
      where: { email },
    });
  }

  async findById(id: string) {
    return this.prisma.user.findUnique({
      where: { id },
      select: {
        id: true,
        fullName: true,
        email: true,
        role: true,
        status: true,
        createdAt: true,
        updatedAt: true,
      },
    });
  }

  async createUser(data: {
    fullName: string;
    email: string;
    passwordHash: string;
    role: "TRAVELER" | "AGENCY";
  }) {
    return this.prisma.$transaction(async (tx) => {
      const user = await tx.user.create({
        data,
        select: {
          id: true,
          fullName: true,
          email: true,
          role: true,
          status: true,
          createdAt: true,
        },
      });

      if (user.role === "AGENCY") {
        await tx.agency.create({
          data: {
            name: `${user.fullName}'s Travel Agency`,
            ownerId: user.id,
          },
        });
      }

      return user;
    });
  }
}