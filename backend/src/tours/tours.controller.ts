// //  import {
// //   Controller,
// //   Get,
// //   Param,
// // } from "@nestjs/common";

// // import { ToursService } from "./tours.service";

// // @Controller("tours")
// // export class ToursController {
// //   constructor(private readonly toursService: ToursService) {}

// //   @Get()
// //   findAll() {
// //     return this.toursService.findAll();
// //   }

// //   @Get(":id")
// //   findOne(@Param("id") id: string) {
// //     return this.toursService.findOne(id);
// //   }
// // }


// import {
//   Controller,
//   Get,
//   Param,
//   Query,
// } from "@nestjs/common";

// import { ToursService } from "./tours.service";

// @Controller("tours")
// export class ToursController {
//   constructor(private readonly toursService: ToursService) {}

//   @Get()
//   findAll(
//     @Query("search") search?: string,
//     @Query("destination") destination?: string,
//     @Query("page") page?: string,
//     @Query("limit") limit?: string,
//   ) {
//     return this.toursService.findAll({
//       search,
//       destination,
//       page: page ? Number(page) : 1,
//       limit: limit ? Number(limit) : 12,
//     });
//   }

//   @Get(":id")
//   findOne(@Param("id") id: string) {
//     return this.toursService.findOne(id);
//   }
// }

import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
  Req,
  UseGuards,
} from "@nestjs/common";
import { JwtAuthGuard } from "../auth/guards/jwt-auth.guard";
import { RolesGuard } from "../auth/guards/roles.guard";
import { Roles } from "../auth/decorators/roles.decorator";
// import type { Request } from "express";
import type { AuthenticatedRequest } from "../auth/types/authenticated-request.type";
import { ToursService } from "./tours.service";
import { CreateTourDto } from "./dto/create-tour.dto";
import { UpdateTourDto } from "./dto/update-tour.dto";
// import { FindToursOptions } from "./types/find-tours-options.type";
@Controller("tours")
export class ToursController {
  constructor(private readonly toursService: ToursService) {}

  /**
   * GET /tours
   *
   * Examples:
   * /tours
   * /tours?search=Simien
   * /tours?destination=Lalibela
   * /tours?page=1&limit=12
   */
  @Get()
  findAll(
    @Query("search") search?: string,
    @Query("destination") destination?: string,
    @Query("category") category?: string,
    @Query("page") page?: string,
    @Query("limit") limit?: string,
  ) {
    return this.toursService.findAll({
      search,
      destination,
      category,
      page: page ? Number(page) : 1,
      limit: limit ? Number(limit) : 12,
    });
  }

  /**
   * GET /tours/:idOrSlug
   *
   * Supports:
   * /tours/uuid
   * /tours/simien-mountains-adventure
   */
  @Get(":idOrSlug")
  findOne(@Param("idOrSlug") idOrSlug: string) {
    return this.toursService.findOne(idOrSlug);
  }

  /**
   * POST /tours
   *
   * We will connect this to admin authorization
   * when we build the admin dashboard.
   */
  // @Post()
  // create(@Body() data: any) {
  //   return this.toursService.create(data);
  // }
//   @Post()
// create(
//   @Query('agencyId') agencyId: string,
//   @Body() createTourDto: CreateTourDto,
// ) {
//   return this.toursService.create(
//     agencyId,
//     createTourDto,
//   );
// }
@Post()
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('AGENCY')
create(
  // @Req() req: Request,
  @Req() req: AuthenticatedRequest,
  @Body() createTourDto: CreateTourDto,
) {
  return this.toursService.create(
    req.user.id,
    createTourDto,
  );
}

  /**
   * PATCH /tours/:id
   */
  // @Patch(":id")
  // update(
  //   @Param("id") id: string,
  //   @Body() data: any,
  // ) {
  //   return this.toursService.update(id, data);
  // }

@Patch(':id')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('AGENCY')
update(
  @Param('id') id: string,
  // @Req() req: Request
  @Req() req: AuthenticatedRequest,
  @Body() updateTourDto: UpdateTourDto,
) {
  return this.toursService.update(
    id,
    req.user.id,
    updateTourDto,
  );
}
//   @Patch(':id')
// update(
//   @Param('id') id: string,
//   @Query('agencyId') agencyId: string,
//   @Body() updateTourDto: UpdateTourDto,
// ) {
//   return this.toursService.update(
//     id,
//     agencyId,
//     updateTourDto,
//   );
// }
  /**
   * DELETE /tours/:id
   */
  // @Delete(":id")
  // remove(@Param("id") id: string) {
  //   return this.toursService.remove(id);
  // }

//   @Delete(':id')
// remove(
//   @Param('id') id: string,
//   @Query('agencyId') agencyId: string,
// ) {
//   return this.toursService.remove(id, agencyId);
// }

@Delete(':id')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('AGENCY')
remove(
  @Param('id') id: string,
  // @Req() req: Request,
  @Req() req: AuthenticatedRequest,
) {
  return this.toursService.remove(
    id,
    req.user.id,
  );
}
}