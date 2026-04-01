import { Router } from "express";
import { UserRole } from "@prisma/client";
import { authGuard } from "../../../middlewares/auth.middleware";
import { requireRoles } from "../../../middlewares/role.middleware";
import { validate } from "../../../middlewares/validate.middleware";
import {
  createUserController,
  deleteUserController,
  getUserByIdController,
  listUsersController,
  updateUserController
} from "../controllers/user.controller";
import { createUserSchema, updateUserSchema } from "../schemas/user.schema";

const userRouter = Router();

userRouter.use(authGuard);
userRouter.use(requireRoles(UserRole.SUPER_ADMIN, UserRole.EDITOR));

/**
 * @openapi
 * /api/v1/users:
 *   get:
 *     tags: [Users]
 *     summary: List users with pagination and filters
 *     security:
 *       - bearerAuth: []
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
 *         name: role
 *         schema:
 *           type: string
 *           enum: [SUPER_ADMIN, EDITOR, AUTHOR]
 *     responses:
 *       200:
 *         description: Paginated users
 */
userRouter.get("/", listUsersController);

/**
 * @openapi
 * /api/v1/users/{id}:
 *   get:
 *     tags: [Users]
 *     summary: Get user by ID
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: User found
 *       404:
 *         description: User not found
 */
userRouter.get("/:id", getUserByIdController);

/**
 * @openapi
 * /api/v1/users:
 *   post:
 *     tags: [Users]
 *     summary: Create a user (super admin)
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateUserInput'
 *     responses:
 *       201:
 *         description: User created
 */
userRouter.post("/", requireRoles(UserRole.SUPER_ADMIN), validate(createUserSchema), createUserController);

/**
 * @openapi
 * /api/v1/users/{id}:
 *   patch:
 *     tags: [Users]
 *     summary: Update user (super admin)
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
 *             $ref: '#/components/schemas/UpdateUserInput'
 *     responses:
 *       200:
 *         description: User updated
 */
userRouter.patch("/:id", requireRoles(UserRole.SUPER_ADMIN), validate(updateUserSchema), updateUserController);

/**
 * @openapi
 * /api/v1/users/{id}:
 *   delete:
 *     tags: [Users]
 *     summary: Delete user (super admin)
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: User deleted
 */
userRouter.delete("/:id", requireRoles(UserRole.SUPER_ADMIN), deleteUserController);

export { userRouter };
