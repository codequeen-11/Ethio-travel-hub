import {
  IsArray,
  IsIn,
  IsInt,
  IsOptional,
  IsString,
  Max,
  Min,
} from "class-validator";

export class GenerateItineraryDto {
  @IsInt()
  @Min(1)
  @Max(14)
  days: number;

  @IsIn(["budget", "standard", "luxury"])
  budgetLevel: "budget" | "standard" | "luxury";

  @IsIn(["culture", "adventure", "wildlife", "culinary", "mixed"])
  travelStyle: "culture" | "adventure" | "wildlife" | "culinary" | "mixed";

  @IsIn(["solo", "couple", "family", "friends"])
  groupType: "solo" | "couple" | "family" | "friends";

  @IsOptional()
  @IsIn(["any", "northern-circuit", "danakil-east", "southern-circuit"])
  regionPreference?:
    | "any"
    | "northern-circuit"
    | "danakil-east"
    | "southern-circuit";

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  interests?: string[];
}
