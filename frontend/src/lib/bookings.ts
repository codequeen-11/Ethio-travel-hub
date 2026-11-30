import { apiFetch } from "./api";

export interface BookingTour {
  id: string;
  title: string;
  slug?: string;
  destination: string;
  imageUrl?: string | null;
  durationDays: number;
  price: number | string;
}

export interface Booking {
  id: string;
  bookingNumber: string;
  travelerId: string;
  tourId: string;
  travelDate: string;
  travelers: number;
  totalAmount: number | string;
  status: "PENDING" | "CONFIRMED" | "CANCELLED";
  paymentStatus: "PENDING" | "PAID" | "FAILED" | "REFUNDED";
  createdAt: string;
  tour: BookingTour;
}

export interface CreateBookingPayload {
  tourId: string;
  travelDate: string;
  travelers: number;
  paymentStatus?: "PENDING" | "PAID";
}

export interface CreateBookingResponse {
  message: string;
  booking: Booking;
}

export interface CancelBookingResponse {
  message: string;
  booking: Booking;
}

export async function createBooking(payload: CreateBookingPayload): Promise<CreateBookingResponse> {
  return apiFetch<CreateBookingResponse>("/bookings", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function getMyBookings(): Promise<Booking[]> {
  return apiFetch<Booking[]>("/bookings/my");
}

export async function cancelBooking(bookingId: string): Promise<CancelBookingResponse> {
  return apiFetch<CancelBookingResponse>(`/bookings/${bookingId}/cancel`, {
    method: "PATCH",
  });
}
