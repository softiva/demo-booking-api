import { NotFoundException } from '@nestjs/common';
import { BookingsService } from './bookings.service';

describe('BookingsService', () => {
  let service: BookingsService;

  beforeEach(() => {
    service = new BookingsService();
  });

  it('creates a confirmed booking', () => {
    const booking = service.create({ customerName: 'Nimal', startsAt: '2027-01-10T09:00:00Z' });
    expect(booking.status).toBe('confirmed');
    expect(service.findOne(booking.id)).toEqual(booking);
  });

  it('changes the start time of a booking', () => {
    const { id } = service.create({ customerName: 'Nimal', startsAt: '2027-01-10T09:00:00Z' });
    const updated = service.update(id, { startsAt: '2027-01-11T10:00:00Z' });
    expect(updated.startsAt).toBe('2027-01-11T10:00:00Z');
  });

  it('throws when the booking does not exist', () => {
    expect(() => service.findOne('missing')).toThrow(NotFoundException);
  });

  it('cancels a booking but keeps it', () => {
    const { id } = service.create({ customerName: 'Nimal', startsAt: '2027-01-10T09:00:00Z' });
    expect(service.cancel(id).status).toBe('cancelled');
    expect(service.findOne(id).status).toBe('cancelled');
  });

  it('cancelling twice is safe', () => {
    const { id } = service.create({ customerName: 'Nimal', startsAt: '2027-01-10T09:00:00Z' });
    service.cancel(id);
    expect(service.cancel(id).status).toBe('cancelled');
  });
});
