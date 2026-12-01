import {
  IsDateString,
  IsEmail,
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Max,
  Min,
} from "class-validator";
import { HospitalityListingType } from "@prisma/client";

export class CreateHospitalityInquiryDto {
  @IsEnum(HospitalityListingType)
  listingType: HospitalityListingType;

  @IsString()
  @IsNotEmpty()
  listingId: string;

  @IsString()
  @IsNotEmpty()
  travelerName: string;

  @IsEmail()
  travelerEmail: string;

  @IsDateString()
  checkInDate: string;

  @IsInt()
  @Min(1)
  @Max(60)
  durationUnits: number;

  @IsInt()
  @Min(1)
  @Max(30)
  guests: number;

  @IsOptional()
  @IsString()
  notes?: string;
}
