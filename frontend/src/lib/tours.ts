import { apiFetch } from "./api";

export interface TourAgency {
  id: string;
  name: string;
  description?: string | null;
  location?: string | null;
  phone?: string | null;
  email?: string | null;
}

export interface TourItineraryItem {
  id: string;
  day: number;
  title: string;
  description: string;
}

export interface TourItem {
  id: string;
  item: string;
}

export interface Tour {
  id: string;
  title: string;
  slug: string;
  description: string;
  longDescription?: string | null;
  destination: string;
  location?: string | null;
  category: string;
  price: number | string;
  durationDays: number;
  duration?: number;
  imageUrl?: string | null;
  image?: string | null;
  rating: number | string;
  reviewCount: number;
  reviews?: number;
  featured: boolean;
  groupSize?: string | null;
  difficulty?: string | null;

  agency?: TourAgency;
  itinerary?: TourItineraryItem[];
  includedItems?: TourItem[];
  excludedItems?: TourItem[];
}

export interface ToursResponse {
  data: Tour[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface GetToursParams {
  search?: string;
  destination?: string;
  category?: string;
  page?: number;
  limit?: number;
}

export function getTours(params?: GetToursParams) {
  const query = new URLSearchParams();

  if (params?.search) query.set("search", params.search);
  if (params?.destination) query.set("destination", params.destination);
  if (params?.category && params.category.toLowerCase() !== "all") {
    query.set("category", params.category.toUpperCase());
  }
  if (params?.page) query.set("page", String(params.page));
  if (params?.limit) query.set("limit", String(params.limit));

  const queryString = query.toString();
  return apiFetch<ToursResponse>(`/tours${queryString ? `?${queryString}` : ""}`);
}

export function getTour(idOrSlug: string) {
  return apiFetch<Tour>(`/tours/${idOrSlug}`);
}
