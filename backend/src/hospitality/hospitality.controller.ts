import { Body, Controller, Get, Post, Query } from "@nestjs/common";
import { CreateHospitalityInquiryDto } from "./dto/create-hospitality-inquiry.dto";
import { HospitalityService } from "./hospitality.service";

@Controller("hospitality")
export class HospitalityController {
  constructor(private readonly hospitalityService: HospitalityService) {}

  @Get("accommodations")
  findAccommodations(
    @Query("search") search?: string,
    @Query("region") region?: string,
    @Query("type") type?: string,
  ) {
    return this.hospitalityService.findAccommodations({ search, region, type });
  }

  @Get("transports")
  findTransports(
    @Query("search") search?: string,
    @Query("vehicleType") vehicleType?: string,
    @Query("minCapacity") minCapacity?: string,
  ) {
    return this.hospitalityService.findTransports({
      search,
      vehicleType,
      minCapacity: minCapacity ? Number(minCapacity) : undefined,
    });
  }

  @Post("inquiries")
  createInquiry(@Body() dto: CreateHospitalityInquiryDto) {
    return this.hospitalityService.createInquiry(dto);
  }
}
