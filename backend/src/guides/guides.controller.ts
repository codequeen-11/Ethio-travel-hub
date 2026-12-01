import { Body, Controller, Get, Param, Post, Query } from "@nestjs/common";
import { CreateGuideInquiryDto } from "./dto/create-guide-inquiry.dto";
import { GuidesService } from "./guides.service";

@Controller("guides")
export class GuidesController {
  constructor(private readonly guidesService: GuidesService) {}

  @Get()
  findAll(
    @Query("search") search?: string,
    @Query("region") region?: string,
    @Query("language") language?: string,
  ) {
    return this.guidesService.findAll({ search, region, language });
  }

  @Get(":idOrSlug")
  findOne(@Param("idOrSlug") idOrSlug: string) {
    return this.guidesService.findOne(idOrSlug);
  }

  @Post(":idOrSlug/inquiries")
  createInquiry(
    @Param("idOrSlug") idOrSlug: string,
    @Body() dto: CreateGuideInquiryDto,
  ) {
    return this.guidesService.createInquiry(idOrSlug, dto);
  }
}
