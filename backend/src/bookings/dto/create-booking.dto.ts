import {
  IsDateString,
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Min,
} from "class-validator";
import { PaymentStatus } from "@prisma/client";

export class CreateBookingDto {
  @IsString()
  @IsNotEmpty()
  tourId: string;

  @IsDateString()
  travelDate: string;

  @IsInt()
  @Min(1)
  travelers: number;

  @IsOptional()
  @IsEnum(PaymentStatus)
  paymentStatus?: PaymentStatus;
}
