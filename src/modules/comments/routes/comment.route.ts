import { Router } from "express";
import { UserRole } from "@prisma/client";
import { authGuard } from "../../../middlewares/auth.middleware";
import { requireRoles } from "../../../middlewares/role.middleware";
import { validate } from "../../../middlewares/validate.middleware";
import {
  createCommentController,
  deleteCommentController,
  getCommentByIdController,
  listCommentsController,
  updateCommentController
} from "../controllers/comment.controller";
import { createCommentSchema, updateCommentSchema } from "../schemas/comment.schema";

const commentRouter = Router();

/**
 * @openapi
 * /api/v1/comments:
 *   get:
 *     tags: [Comments]
 *     summary: List comments with filters
 *     parameters:
 *       - in: query
 *         name: page
 *         schema: { type: integer, default: 1 }
 *       - in: query
 *         name: limit
 *         schema: { type: integer, default: 10 }
 *       - in: query
 *         name: article_id
 *         schema: { type: string }
 *       - in: query
 *         name: is_approved
 *         schema: { type: boolean }
 *     responses:
 *       200:
 *         description: Paginated comments
 */
commentRouter.get("/", listCommentsController);

/**
 * @openapi
 * /api/v1/comments/{id}:
 *   get:
 *     tags: [Comments]
 *     summary: Get comment by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Comment found
 */
commentRouter.get("/:id", getCommentByIdController);

/**
 * @openapi
 * /api/v1/comments:
 *   post:
 *     tags: [Comments]
 *     summary: Create comment
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateCommentInput'
 *     responses:
 *       201:
 *         description: Comment created
 */
commentRouter.post("/", validate(createCommentSchema), createCommentController);

/**
 * @openapi
 * /api/v1/comments/{id}:
 *   patch:
 *     tags: [Comments]
 *     summary: Moderate or update comment
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UpdateCommentInput'
 *     responses:
 *       200:
 *         description: Comment updated
 */
commentRouter.patch("/:id", authGuard, requireRoles(UserRole.SUPER_ADMIN, UserRole.EDITOR), validate(updateCommentSchema), updateCommentController);

/**
 * @openapi
 * /api/v1/comments/{id}:
 *   delete:
 *     tags: [Comments]
 *     summary: Delete comment
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Comment deleted
 */
commentRouter.delete("/:id", authGuard, requireRoles(UserRole.SUPER_ADMIN, UserRole.EDITOR), deleteCommentController);

export { commentRouter };
