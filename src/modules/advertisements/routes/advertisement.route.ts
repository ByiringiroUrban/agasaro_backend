import { Router } from "express";
import { UserRole } from "@prisma/client";
import { authGuard } from "../../../middlewares/auth.middleware";
import { requireRoles } from "../../../middlewares/role.middleware";
import { validate } from "../../../middlewares/validate.middleware";
import {
  createAdvertisementController,
  deleteAdvertisementController,
  getAdvertisementByIdController,
  listAdvertisementsController,
  updateAdvertisementController
} from "../controllers/advertisement.controller";
import { createAdvertisementSchema, updateAdvertisementSchema } from "../schemas/advertisement.schema";

const advertisementRouter = Router();

advertisementRouter.get("/", listAdvertisementsController);

advertisementRouter.get("/:id", getAdvertisementByIdController);

advertisementRouter.post(
  "/",
  authGuard,
  requireRoles(UserRole.SUPER_ADMIN, UserRole.EDITOR),
  validate(createAdvertisementSchema),
  createAdvertisementController
);

advertisementRouter.patch(
  "/:id",
  authGuard,
  requireRoles(UserRole.SUPER_ADMIN, UserRole.EDITOR),
  validate(updateAdvertisementSchema),
  updateAdvertisementController
);

advertisementRouter.delete(
  "/:id",
  authGuard,
  requireRoles(UserRole.SUPER_ADMIN),
  deleteAdvertisementController
);

export { advertisementRouter };
