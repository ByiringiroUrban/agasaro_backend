import { z } from "zod";

export const createDonationSchema = z.object({
  amount: z.number().int().min(100),
  currency: z.string().optional(),
  donor_name: z.string().optional(),
  email: z.union([z.string().email(), z.literal("")]).optional(),
  phone: z.string().optional(),
  payment_method: z.enum(["card", "momo"]).optional()
});

export type CreateDonationInput = z.infer<typeof createDonationSchema>;
