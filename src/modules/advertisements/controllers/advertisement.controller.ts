import { Request, Response } from "express";
import { AdPlacement } from "@prisma/client";
import { asyncHandler } from "../../../utils/async-handler";
import { parsePagination } from "../../../utils/pagination";
import {
  createAdvertisement,
  deleteAdvertisement,
  getAdvertisementById,
  listAdvertisements,
  updateAdvertisement
} from "../services/advertisement.service";

export const createAdvertisementController = asyncHandler(async (req: Request, res: Response) => {
  const data = await createAdvertisement(req.body);
  res.status(201).json({ success: true, data });
});

export const listAdvertisementsController = asyncHandler(async (req: Request, res: Response) => {
  const { page, limit } = parsePagination(String(req.query.page ?? "1"), String(req.query.limit ?? "50"));
  const placement = req.query.placement
    ? (String(req.query.placement) as AdPlacement)
    : undefined;
  const active_only = req.query.active_only === "true";

  const data = await listAdvertisements({ page, limit, placement, active_only });
  res.status(200).json({ success: true, data });
});

export const getAdvertisementByIdController = asyncHandler(async (req: Request, res: Response) => {
  const data = await getAdvertisementById(String(req.params.id));
  res.status(200).json({ success: true, data });
});

export const updateAdvertisementController = asyncHandler(async (req: Request, res: Response) => {
  const data = await updateAdvertisement(String(req.params.id), req.body);
  res.status(200).json({ success: true, data });
});

export const deleteAdvertisementController = asyncHandler(async (req: Request, res: Response) => {
  await deleteAdvertisement(String(req.params.id));
  res.status(200).json({ success: true, message: "Advertisement deleted" });
});
