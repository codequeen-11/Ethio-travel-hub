import {
  IsDateString,
  IsEmail,
  IsInt,
  IsNotEmpty,
  IsString,
  Max,
  Min,
} from "class-validator";

export class CreateGuideInquiryDto {
  @IsString()
  @IsNotEmpty()
  travelerName: string;

  @IsEmail()
  travelerEmail: string;

  @IsDateString()
  preferredDate: string;

  @IsInt()
  @Min(1)
  @Max(30)
  days: number;

  @IsInt()
  @Min(1)
  @Max(30)
  groupSize: number;

  @IsString()
  @IsNotEmpty()
  message: string;
}
