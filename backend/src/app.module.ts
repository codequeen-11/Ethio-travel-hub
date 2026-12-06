// import { Module } from '@nestjs/common';
// import { AppController } from './app.controller';
// import { AppService } from './app.service';
// import { PrismaModule } from "./prisma/prisma.module";
// import { UsersModule } from './users/users.module';
// import { AuthModule } from './auth/auth.module';
// @Module({
//   imports: [PrismaModule, UsersModule, AuthModule, ToursModule],
//   controllers: [AppController],
//   providers: [AppService],
// })
// export class AppModule {}

// // import { Module } from "@nestjs/common";

// // import { PrismaModule } from "./prisma/prisma.module";
// // import { UsersModule } from "./users/users.module";
// // import { AuthModule } from "./auth/auth.module";
// import { ToursModule } from './tours/tours.module';

// // @Module({
// //   imports: [
// //     PrismaModule,
// //     UsersModule,
// //     AuthModule,
// //   ],
// // })
// // export class AppModule {}

import { Module } from "@nestjs/common";

import { AppController } from "./app.controller";
import { AppService } from "./app.service";
import { PrismaModule } from "./prisma/prisma.module";
import { UsersModule } from "./users/users.module";
import { AuthModule } from "./auth/auth.module";
import { ToursModule } from "./tours/tours.module";
import { AgencyModule } from "./agency/agency.module";
import { BookingsModule } from "./bookings/bookings.module";
import { ReviewsModule } from "./reviews/reviews.module";
import { AdminModule } from "./admin/admin.module";
import { GuidesModule } from "./guides/guides.module";
import { PlannerModule } from "./planner/planner.module";
import { HospitalityModule } from "./hospitality/hospitality.module";
@Module({
  imports: [
    PrismaModule,
    UsersModule,
    AuthModule,
    ToursModule,
    AgencyModule,
    BookingsModule,
    ReviewsModule,
    AdminModule,
    GuidesModule,
    PlannerModule,
    HospitalityModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}