import { Request, Response } from "express";
import { asyncHandler } from "../../../utils/async-handler";
import { parsePagination } from "../../../utils/pagination";
import {
  createSubscriber,
  deleteSubscriber,
  getSubscriberById,
  listSubscribers,
  updateSubscriber
} from "../services/subscriber.service";

export const createSubscriberController = asyncHandler(async (req: Request, res: Response) => {
  const data = await createSubscriber(req.body);
  res.status(201).json({ success: true, data });
});

export const listSubscribersController = asyncHandler(async (req: Request, res: Response) => {
  const { page, limit } = parsePagination(String(req.query.page ?? "1"), String(req.query.limit ?? "10"));
  const search = req.query.search ? String(req.query.search) : undefined;
  const is_active = req.query.is_active !== undefined ? String(req.query.is_active) === "true" : undefined;

  const data = await listSubscribers({ page, limit, search, is_active });
  res.status(200).json({ success: true, data });
});

export const getSubscriberByIdController = asyncHandler(async (req: Request, res: Response) => {
  const data = await getSubscriberById(String(req.params.id));
  res.status(200).json({ success: true, data });
});

export const updateSubscriberController = asyncHandler(async (req: Request, res: Response) => {
  const data = await updateSubscriber(String(req.params.id), req.body);
  res.status(200).json({ success: true, data });
});

export const deleteSubscriberController = asyncHandler(async (req: Request, res: Response) => {
  await deleteSubscriber(String(req.params.id));
  res.status(200).json({ success: true, message: "Subscriber deleted" });
});
