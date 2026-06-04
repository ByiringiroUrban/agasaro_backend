import { Request, Response } from "express";
import { asyncHandler } from "../../../utils/async-handler";
import { getOverviewStats } from "../services/stats.service";

export const overviewStatsController = asyncHandler(async (_req: Request, res: Response) => {
  const data = await getOverviewStats();
  res.status(200).json({ success: true, data });
});
