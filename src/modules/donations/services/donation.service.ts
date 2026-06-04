import { prisma } from "../../../db/prisma";
import { CreateDonationInput } from "../schemas/donation.schema";

export const createDonation = async (payload: CreateDonationInput) => {
  return prisma.donation.create({
    data: {
      amount: payload.amount,
      currency: payload.currency ?? "RWF",
      donor_name: payload.donor_name,
      email: payload.email,
      phone: payload.phone,
      payment_method: payload.payment_method,
      status: "COMPLETED"
    }
  });
};
