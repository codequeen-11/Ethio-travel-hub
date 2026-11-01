import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Post,
  Req,
  UseGuards,
} from "@nestjs/common";

import { JwtAuthGuard } from "../auth/guards/jwt-auth.guard";
import type { AuthenticatedRequest } from "../auth/types/authenticated-request.type";

import { Roles } from "../auth/decorators/roles.decorator";
import { RolesGuard } from "../auth/guards/roles.guard";

import { CreateBookingDto } from "./dto/create-booking.dto";
import { BookingsService } from "./bookings.service";

import { UpdateBookingStatusDto } from "./dto/update-booking-status.dto";
@Controller("bookings")
export class BookingsController {
  constructor(
    private readonly bookingsService: BookingsService,
  ) {}

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles("TRAVELER")
  create(
    @Req() req: AuthenticatedRequest,
    @Body() createBookingDto: CreateBookingDto,
  ) {
    return this.bookingsService.create(
      req.user.id,
      createBookingDto,
    );
  }

   @Get("my")
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles("TRAVELER")
findMyBookings(
  @Req() req: AuthenticatedRequest,
) {
  return this.bookingsService.findMyBookings(
    req.user.id,
  );
}  

@Get("agency")
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles("AGENCY")
findAgencyBookings(
  @Req() req: AuthenticatedRequest,
) {
  return this.bookingsService.findAgencyBookings(
    req.user.id,
  );
}

 // Update booking status
@Patch(":id/status")
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles("AGENCY")
updateStatus(
  @Param("id") id: string,
  @Req() req: AuthenticatedRequest,
  @Body() dto: UpdateBookingStatusDto,
) {
  return this.bookingsService.updateStatus(
    id,
    req.user.id,
    dto,
  );
}

// Get one booking
  @Get(":id")
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles("TRAVELER")
  findOne(
    @Req() req: AuthenticatedRequest,
    @Param("id") id: string,
  ) {
    return this.bookingsService.findOne(
      req.user.id,
      id,
    );
  }

  // Cancel booking
  @Patch(":id/cancel")
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles("TRAVELER")
  cancel(
    @Req() req: AuthenticatedRequest,
    @Param("id") id: string,
  ) {
    return this.bookingsService.cancel(
      req.user.id,
      id,
    );
  } 
 

// @Get("agency")
// @UseGuards(JwtAuthGuard, RolesGuard)
// @Roles("AGENCY")
// findAgencyBookings(
//   @Req() req: AuthenticatedRequest,
// ) {
//   return this.bookingsService.findAgencyBookings(
//     req.user.id,
//   );
// }
  // Update booking status
// @Patch(":id/status")
// @UseGuards(JwtAuthGuard, RolesGuard)
// @Roles("AGENCY")
// updateStatus(
//   @Param("id") id: string,
//   @Req() req: AuthenticatedRequest,
//   @Body() dto: UpdateBookingStatusDto,
// ) {
//   return this.bookingsService.updateStatus(
//     id,
//     req.user.id,
//     dto,
//   );
// }

}