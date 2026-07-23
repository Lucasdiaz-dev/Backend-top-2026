import { Role } from "../generated/prisma/client";

export type User = {
  id: string;
  email: string;
  passwordHash: string;
  role: Role;
  createdAt: Date;
  updatedAt: Date;
};

export type UserResponse = {
  id: string;
  email: string;
  role: Role;
  createdAt: Date;
};
