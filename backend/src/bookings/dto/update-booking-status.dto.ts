import {
  IsEnum,
  
} from "class-validator";

export enum BookingStatusDto {
  PENDING = "PENDING",
  CONFIRMED = "CONFIRMED",
  CANCELLED = "CANCELLED",
}

export class UpdateBookingStatusDto {
  @IsEnum(BookingStatusDto)
  status: BookingStatusDto;
}