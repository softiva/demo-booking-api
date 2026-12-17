import { Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { Booking } from './booking.entity';
import { CreateBookingDto } from './dto/create-booking.dto';
import { UpdateBookingDto } from './dto/update-booking.dto';

@Injectable()
export class BookingsService {
  private readonly bookings = new Map<string, Booking>();

  create(dto: CreateBookingDto): Booking {
    const booking: Booking = {
      id: randomUUID(),
      customerName: dto.customerName,
      startsAt: dto.startsAt,
      status: 'confirmed',
    };
    this.bookings.set(booking.id, booking);
    return booking;
  }

  findOne(id: string): Booking {
    const booking = this.bookings.get(id);
    if (!booking) {
      throw new NotFoundException(`Booking ${id} not found`);
    }
    return booking;
  }

  update(id: string, dto: UpdateBookingDto): Booking {
    const booking = this.findOne(id);
    booking.startsAt = dto.startsAt;
    return booking;
  }
}
