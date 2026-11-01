// import { apiFetch } from "./api";

// export interface Tour {
//   id: string;
//   title: string;
//   slug: string;
//   description: string;
//   destination: string;
//   price: string;
//   durationDays: number;
//   imageUrl?: string | null;
//   agency: {
//     id: string;
//     name: string;
//     location?: string | null;
//   };
// }

// interface ToursResponse {
//   data: Tour[];
//   pagination: {
//     page: number;
//     limit: number;
//     total: number;
//     totalPages: number;
//   };
// }

// export function getTours() {
//   return apiFetch<ToursResponse>("/tours");
// }

// export function getTour(id: string) {
//   return apiFetch<Tour>(`/tours/${id}`);
// }

import { apiFetch } from "./api";

export interface Tour {
  id: string;
  title: string;
  slug: string;
  description: string;
  destination: string;
  category: string;
  price: string;
  durationDays: number;
  imageUrl: string | null;
  rating: string;
  reviews: number;
  featured: boolean;

  agency: {
    id: string;
    name: string;
    location: string | null;
  };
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

export function getTours() {
  return apiFetch<ToursResponse>("/tours");
}

export function getTour(id: string) {
  return apiFetch<Tour>(`/tours/${id}`);
}