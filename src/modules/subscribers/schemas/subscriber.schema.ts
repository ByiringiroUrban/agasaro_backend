import { z } from "zod";

export const createSubscriberSchema = z.object({
  email: z.string().email().toLowerCase(),
  is_active: z.boolean().optional()
});

export const updateSubscriberSchema = z.object({
  email: z.string().email().toLowerCase().optional(),
  is_active: z.boolean().optional()
});

export type CreateSubscriberInput = z.infer<typeof createSubscriberSchema>;
export type UpdateSubscriberInput = z.infer<typeof updateSubscriberSchema>;
