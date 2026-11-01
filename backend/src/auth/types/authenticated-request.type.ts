import type { Request } from "express";

export interface AuthenticatedUser {
  id: string;
  fullName: string;
  email: string;
  role: string;
  status: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface AuthenticatedRequest extends Request {
  user: AuthenticatedUser;
}