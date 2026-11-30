import { apiFetch } from "./api";

export interface AgencyInfo {
  id: string;
  name: string;
  description: string | null;
  location: string | null;
  phone?: string | null;
  email?: string | null;
  _count?: {
    tours: number;
  };
}

export interface AgencyStats {
  totalTours: number;
  totalBookings: number;
  pendingBookings: number;
  confirmedBookings: number;
}

export interface AgencyBookingTraveler {
  id: string;
  fullName: string;
  email: string;
}

export interface AgencyBookingTour {
  id: string;
  title: string;
  slug?: string;
  destination?: string;
  imageUrl?: string | null;
  durationDays?: number;
}

export interface AgencyBooking {
  id: string;
  bookingReference: string;
  startDate: string;
  seats: number;
  totalPrice: number | string;
  status: "PENDING" | "CONFIRMED" | "CANCELLED";
  paymentStatus: string;
  specialRequests?: string | null;
  createdAt: string;
  traveler: AgencyBookingTraveler;
  tour: AgencyBookingTour;
}

export interface AgencyDashboardResponse {
  agency: AgencyInfo;
  stats: AgencyStats;
  recentBookings: AgencyBooking[];
}

export interface ItineraryItem {
  id?: string;
  day: number;
  title: string;
  description: string;
}

export interface IncludedItem {
  id?: string;
  item: string;
}

export interface ExcludedItem {
  id?: string;
  item: string;
}

export interface AgencyTour {
  id: string;
  title: string;
  slug: string;
  description: string;
  longDescription?: string | null;
  destination: string;
  location?: string | null;
  category: "CULTURE" | "ADVENTURE" | "NATURE" | "WILDLIFE" | "HISTORY";
  price: number | string;
  durationDays: number;
  imageUrl?: string | null;
  featured: boolean;
  groupSize?: string | null;
  difficulty?: string | null;
  createdAt: string;
  _count?: {
    bookings: number;
  };
  itinerary?: ItineraryItem[];
  includedItems?: IncludedItem[];
  excludedItems?: ExcludedItem[];
}

export interface CreateTourPayload {
  title: string;
  slug: string;
  description: string;
  longDescription?: string;
  destination: string;
  location?: string;
  category: "CULTURE" | "ADVENTURE" | "NATURE" | "WILDLIFE" | "HISTORY";
  price: number;
  durationDays: number;
  imageUrl?: string;
  featured?: boolean;
  groupSize?: string;
  difficulty?: string;
  includedItems?: string[];
  excludedItems?: string[];
  itinerary?: {
    day: number;
    title: string;
    description: string;
  }[];
}

export async function getAgencyDashboard(): Promise<AgencyDashboardResponse> {
  return apiFetch<AgencyDashboardResponse>("/agency/dashboard");
}

export async function getAgencyTours(): Promise<AgencyTour[]> {
  return apiFetch<AgencyTour[]>("/agency/tours");
}

export async function getAgencyBookings(): Promise<AgencyBooking[]> {
  return apiFetch<AgencyBooking[]>("/bookings/agency");
}

export async function updateBookingStatus(
  bookingId: string,
  status: "CONFIRMED" | "CANCELLED",
): Promise<AgencyBooking> {
  return apiFetch<AgencyBooking>(`/bookings/${bookingId}/status`, {
    method: "PATCH",
    body: JSON.stringify({ status }),
  });
}

export async function createTour(data: CreateTourPayload): Promise<AgencyTour> {
  return apiFetch<AgencyTour>("/tours", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export async function updateTour(
  id: string,
  data: Partial<CreateTourPayload>,
): Promise<AgencyTour> {
  return apiFetch<AgencyTour>(`/tours/${id}`, {
    method: "PATCH",
    body: JSON.stringify(data),
  });
}

export async function deleteTour(id: string): Promise<{ message: string }> {
  return apiFetch<{ message: string }>(`/tours/${id}`, {
    method: "DELETE",
  });
}
