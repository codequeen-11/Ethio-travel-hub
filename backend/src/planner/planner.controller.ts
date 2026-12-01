import { Body, Controller, Post } from "@nestjs/common";
import { GenerateItineraryDto } from "./dto/generate-itinerary.dto";
import { PlannerService } from "./planner.service";

@Controller("planner")
export class PlannerController {
  constructor(private readonly plannerService: PlannerService) {}

  @Post("generate")
  generate(@Body() dto: GenerateItineraryDto) {
    return this.plannerService.generate(dto);
  }
}
