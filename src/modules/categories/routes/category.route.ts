import { Router } from "express";
import { UserRole } from "@prisma/client";
import { authGuard } from "../../../middlewares/auth.middleware";
import { requireRoles } from "../../../middlewares/role.middleware";
import { validate } from "../../../middlewares/validate.middleware";
import {
  createCategoryController,
  deleteCategoryController,
  getCategoryByIdController,
  listCategoriesController,
  updateCategoryController
} from "../controllers/category.controller";
import { createCategorySchema, updateCategorySchema } from "../schemas/category.schema";

const categoryRouter = Router();

/**
 * @openapi
 * /api/v1/categories:
 *   get:
 *     tags: [Categories]
 *     summary: List categories with pagination and search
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
 *     responses:
 *       200:
 *         description: Paginated categories
 */
categoryRouter.get("/", listCategoriesController);

/**
 * @openapi
 * /api/v1/categories/{id}:
 *   get:
 *     tags: [Categories]
 *     summary: Get category by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Category found
 */
categoryRouter.get("/:id", getCategoryByIdController);

/**
 * @openapi
 * /api/v1/categories:
 *   post:
 *     tags: [Categories]
 *     summary: Create category
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateCategoryInput'
 *     responses:
 *       201:
 *         description: Category created
 */
categoryRouter.post("/", authGuard, requireRoles(UserRole.SUPER_ADMIN, UserRole.EDITOR), validate(createCategorySchema), createCategoryController);

/**
 * @openapi
 * /api/v1/categories/{id}:
 *   patch:
 *     tags: [Categories]
 *     summary: Update category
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
 *             $ref: '#/components/schemas/UpdateCategoryInput'
 *     responses:
 *       200:
 *         description: Category updated
 */
categoryRouter.patch("/:id", authGuard, requireRoles(UserRole.SUPER_ADMIN, UserRole.EDITOR), validate(updateCategorySchema), updateCategoryController);

/**
 * @openapi
 * /api/v1/categories/{id}:
 *   delete:
 *     tags: [Categories]
 *     summary: Delete category
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Category deleted
 */
categoryRouter.delete("/:id", authGuard, requireRoles(UserRole.SUPER_ADMIN), deleteCategoryController);

export { categoryRouter };
