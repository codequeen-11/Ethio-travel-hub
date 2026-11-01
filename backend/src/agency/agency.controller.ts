import {
  Body,
  Controller,
  Get,
  Patch,
  Req,
  UseGuards,
} from "@nestjs/common";

import { JwtAuthGuard } from "../auth/guards/jwt-auth.guard";
import { RolesGuard } from "../auth/guards/roles.guard";
import { Roles } from "../auth/decorators/roles.decorator";

import type { AuthenticatedRequest } from "../auth/types/authenticated-request.type";

import { AgencyService } from "./agency.service";
import { UpdateAgencyDto } from "./dto/update-agency.dto";

@Controller("agency")
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles("AGENCY")
export class AgencyController {
  constructor(
    private readonly agencyService: AgencyService,
  ) {}

  @Get("profile")
  getProfile(
    @Req() req: AuthenticatedRequest,
  ) {
    return this.agencyService.getProfile(
      req.user.id,
    );
  }

  @Patch("profile")
  updateProfile(
    @Req() req: AuthenticatedRequest,
    @Body() updateAgencyDto: UpdateAgencyDto,
  ) {
    return this.agencyService.updateProfile(
      req.user.id,
      updateAgencyDto,
    );
  }

  @Get("dashboard")
  getDashboard(
    @Req() req: AuthenticatedRequest,
  ) {
    return this.agencyService.getDashboard(
      req.user.id,
    );
  }

  @Get("tours")
  getMyTours(
    @Req() req: AuthenticatedRequest,
  ) {
    return this.agencyService.getMyTours(
      req.user.id,
    );
  }
}