import { apiFetch } from "./api";

export interface User {
  id: string;
  fullName: string;
  email: string;
  role: "TRAVELER" | "AGENCY" | "ADMIN";
}

export interface AuthResponse {
  message: string;
  accessToken: string;
  user: User;
}

const TOKEN_KEY = "ethiotravel_token";
const USER_KEY = "ethiotravel_user";

export function getStoredToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(TOKEN_KEY);
}

export function getStoredUser(): User | null {
  if (typeof window === "undefined") return null;
  const user = localStorage.getItem(USER_KEY);
  if (!user) return null;
  try {
    return JSON.parse(user);
  } catch {
    return null;
  }
}

export function setAuthSession(token: string, user: User) {
  if (typeof window === "undefined") return;
  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(USER_KEY, JSON.stringify(user));
}

export function clearAuthSession() {
  if (typeof window === "undefined") return;
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
}

export async function login(email: string, password: string): Promise<AuthResponse> {
  const data = await apiFetch<AuthResponse>("/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });

  setAuthSession(data.accessToken, data.user);
  return data;
}

export async function register(
  fullName: string,
  email: string,
  password: string,
  role: "TRAVELER" | "AGENCY" = "TRAVELER",
): Promise<{ message: string; user: User }> {
  return apiFetch<{ message: string; user: User }>("/auth/register", {
    method: "POST",
    body: JSON.stringify({ fullName, email, password, role }),
  });
}

export async function getCurrentUser(): Promise<User | null> {
  const token = getStoredToken();
  if (!token) return null;

  try {
    return await apiFetch<User>("/auth/me");
  } catch {
    clearAuthSession();
    return null;
  }
}

