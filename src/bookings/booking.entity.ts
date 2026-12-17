export type BookingStatus = 'confirmed' | 'cancelled';

export interface Booking {
  id: string;
  customerName: string;
  startsAt: string; // ISO 8601 date-time
  status: BookingStatus;
}
