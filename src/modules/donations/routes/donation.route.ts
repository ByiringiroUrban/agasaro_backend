import { Router } from "express";
import { createDonationController } from "../controllers/donation.controller";

const donationRouter = Router();

donationRouter.post("/", ...createDonationController);

export { donationRouter };
