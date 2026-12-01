import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  UseGuards,
} from "@nestjs/common";
import { JwtAuthGuard } from "../auth/guards/jwt-auth.guard";
import { RolesGuard } from "../auth/guards/roles.guard";
import { Roles } from "../auth/decorators/roles.decorator";
import { AdminService } from "./admin.service";
import { UpdateUserStatusDto } from "./dto/update-user-status.dto";

@Controller("admin")
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles("ADMIN")
export class AdminController {
  constructor(private readonly adminService: AdminService) {}

  @Get("stats")
  getStats() {
    return this.adminService.getStats();
  }

  @Get("agencies")
  getAgencies() {
    return this.adminService.getAgencies();
  }

  @Get("users")
  getUsers() {
    return this.adminService.getUsers();
  }

  @Patch("users/:id/status")
  updateUserStatus(
    @Param("id") id: string,
    @Body() dto: UpdateUserStatusDto,
  ) {
    return this.adminService.updateUserStatus(id, dto.status);
  }

  @Get("tours")
  getTours() {
    return this.adminService.getTours();
  }

  @Patch("tours/:id/feature")
  toggleTourFeature(@Param("id") id: string) {
    return this.adminService.toggleTourFeature(id);
  }

  @Delete("tours/:id")
  deleteTour(@Param("id") id: string) {
    return this.adminService.deleteTour(id);
  }
}
