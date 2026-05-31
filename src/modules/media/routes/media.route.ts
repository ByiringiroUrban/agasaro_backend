import { Router } from "express";
import { UserRole } from "@prisma/client";
import { authGuard } from "../../../middlewares/auth.middleware";
import { mediaUpload } from "../../../middlewares/upload.middleware";
import { requireRoles } from "../../../middlewares/role.middleware";
import { uploadMediaController } from "../controllers/media.controller";

const mediaRouter = Router();

/**
 * @openapi
 * /api/v1/media/upload:
 *   post:
 *     tags: [Media]
 *     summary: Upload image or video to Cloudinary
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required: [file]
 *             properties:
 *               file:
 *                 type: string
 *                 format: binary
 *               resource_type:
 *                 type: string
 *                 enum: [image, video, auto]
 *     responses:
 *       201:
 *         description: Upload successful — returns secure URL
 */
mediaRouter.post(
  "/upload",
  authGuard,
  requireRoles(UserRole.SUPER_ADMIN, UserRole.EDITOR, UserRole.AUTHOR),
  mediaUpload.single("file"),
  uploadMediaController
);

export { mediaRouter };
