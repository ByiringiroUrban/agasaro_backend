import { Router } from "express";
import { UserRole } from "@prisma/client";
import { authGuard } from "../../../middlewares/auth.middleware";
import { requireRoles } from "../../../middlewares/role.middleware";
import { overviewStatsController } from "../controllers/stats.controller";

const statsRouter = Router();

statsRouter.get(
  "/overview",
  authGuard,
  requireRoles(UserRole.SUPER_ADMIN, UserRole.EDITOR, UserRole.AUTHOR),
  overviewStatsController
);

export { statsRouter };
