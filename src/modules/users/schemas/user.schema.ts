import { z } from "zod";
import { UserRole } from "@prisma/client";

export const createUserSchema = z.object({
  name: z.string().min(2),
  email: z.string().email().toLowerCase(),
  password: z.string().min(8),
  role: z.nativeEnum(UserRole).optional(),
  bio: z.string().optional(),
  profile_picture: z.string().url().optional(),
  social_links: z.record(z.string(), z.string()).optional()
});

export const updateUserSchema = z.object({
  name: z.string().min(2).optional(),
  email: z.string().email().toLowerCase().optional(),
  password: z.string().min(8).optional(),
  role: z.nativeEnum(UserRole).optional(),
  bio: z.string().nullable().optional(),
  profile_picture: z.string().url().nullable().optional(),
  social_links: z.record(z.string(), z.string()).nullable().optional()
});

export type CreateUserInput = z.infer<typeof createUserSchema>;
export type UpdateUserInput = z.infer<typeof updateUserSchema>;
