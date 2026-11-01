// import { Module } from '@nestjs/common';
// import { ToursService } from './tours.service';
// import { ToursController } from './tours.controller';

// @Module({
//   providers: [ToursService],
//   controllers: [ToursController]
// })
// export class ToursModule {}

import { Module } from "@nestjs/common";
import { ToursController } from "./tours.controller";
import { ToursService } from "./tours.service";

@Module({
  controllers: [ToursController],
  providers: [ToursService],
  exports: [ToursService],
})
export class ToursModule {}