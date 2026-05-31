import { Router } from "express";
import { UserRole } from "@prisma/client";
import { authGuard } from "../../../middlewares/auth.middleware";
import { requireRoles } from "../../../middlewares/role.middleware";
import { validate } from "../../../middlewares/validate.middleware";
import {
  createArticleController,
  deleteArticleController,
  getArticleByIdController,
  getArticleBySlugController,
  listArticlesController,
  updateArticleController
} from "../controllers/article.controller";
import { createArticleSchema, updateArticleSchema } from "../schemas/article.schema";

const articleRouter = Router();

/**
 * @openapi
 * /api/v1/articles:
 *   get:
 *     tags: [Articles]
 *     summary: List articles with pagination and filters
 *     parameters:
 *       - in: query
 *         name: page
 *         schema: { type: integer, default: 1 }
 *       - in: query
 *         name: limit
 *         schema: { type: integer, default: 10 }
 *       - in: query
 *         name: search
 *         schema: { type: string }
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *           enum: [DRAFT, PUBLISHED, ARCHIVED]
 *       - in: query
 *         name: category_id
 *         schema: { type: string }
 *       - in: query
 *         name: author_id
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Paginated articles
 */
articleRouter.get("/", listArticlesController);

articleRouter.get("/slug/:slug", getArticleBySlugController);

/**
 * @openapi
 * /api/v1/articles/{id}:
 *   get:
 *     tags: [Articles]
 *     summary: Get article by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Article found
 */
articleRouter.get("/:id", getArticleByIdController);

/**
 * @openapi
 * /api/v1/articles:
 *   post:
 *     tags: [Articles]
 *     summary: Create article
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateArticleInput'
 *     responses:
 *       201:
 *         description: Article created
 */
articleRouter.post("/", authGuard, requireRoles(UserRole.SUPER_ADMIN, UserRole.EDITOR, UserRole.AUTHOR), validate(createArticleSchema), createArticleController);

/**
 * @openapi
 * /api/v1/articles/{id}:
 *   patch:
 *     tags: [Articles]
 *     summary: Update article (author owns, or editor/admin)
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
 *             $ref: '#/components/schemas/UpdateArticleInput'
 *     responses:
 *       200:
 *         description: Article updated
 */
articleRouter.patch("/:id", authGuard, requireRoles(UserRole.SUPER_ADMIN, UserRole.EDITOR, UserRole.AUTHOR), validate(updateArticleSchema), updateArticleController);

/**
 * @openapi
 * /api/v1/articles/{id}:
 *   delete:
 *     tags: [Articles]
 *     summary: Delete article (author owns, or editor/admin)
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Article deleted
 */
articleRouter.delete("/:id", authGuard, requireRoles(UserRole.SUPER_ADMIN, UserRole.EDITOR, UserRole.AUTHOR), deleteArticleController);

export { articleRouter };
