import { Request, Response } from "express";
import { asyncHandler } from "../../../utils/async-handler";
import { validate } from "../../../middlewares/validate.middleware";
import { createDonationSchema } from "../schemas/donation.schema";
import { createDonation } from "../services/donation.service";

export const createDonationController = [
  validate(createDonationSchema),
  asyncHandler(async (req: Request, res: Response) => {
    const data = await createDonation(req.body);
    res.status(201).json({ success: true, data });
  })
];
