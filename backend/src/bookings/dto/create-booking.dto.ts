import {
  IsDateString,
  IsInt,
  IsNotEmpty,
  IsPositive,
  IsString,
  Min,
} from "class-validator";

export class CreateBookingDto {
  @IsString()
  @IsNotEmpty()
  tourId: string;

  @IsDateString()
  travelDate: string;

  @IsInt()
  @Min(1)
  travelers: number;
}