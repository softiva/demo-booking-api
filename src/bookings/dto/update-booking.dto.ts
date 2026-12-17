import { IsISO8601 } from 'class-validator';

export class UpdateBookingDto {
  @IsISO8601()
  startsAt: string;
}
