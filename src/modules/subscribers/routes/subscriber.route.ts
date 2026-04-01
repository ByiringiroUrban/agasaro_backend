import { Router } from "express";
import { UserRole } from "@prisma/client";
import { authGuard } from "../../../middlewares/auth.middleware";
import { requireRoles } from "../../../middlewares/role.middleware";
import { validate } from "../../../middlewares/validate.middleware";
import {
  createSubscriberController,
  deleteSubscriberController,
  getSubscriberByIdController,
  listSubscribersController,
  updateSubscriberController
} from "../controllers/subscriber.controller";
import { createSubscriberSchema, updateSubscriberSchema } from "../schemas/subscriber.schema";

const subscriberRouter = Router();

/**
 * @openapi
 * /api/v1/subscribers:
 *   post:
 *     tags: [Subscribers]
 *     summary: Subscribe by email
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateSubscriberInput'
 *     responses:
 *       201:
 *         description: Subscriber created
 */
subscriberRouter.post("/", validate(createSubscriberSchema), createSubscriberController);

/**
 * @openapi
 * /api/v1/subscribers:
 *   get:
 *     tags: [Subscribers]
 *     summary: List subscribers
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
 *         name: is_active
 *         schema: { type: boolean }
 *     responses:
 *       200:
 *         description: Paginated subscribers
 */
subscriberRouter.get("/", authGuard, requireRoles(UserRole.SUPER_ADMIN, UserRole.EDITOR), listSubscribersController);

/**
 * @openapi
 * /api/v1/subscribers/{id}:
 *   get:
 *     tags: [Subscribers]
 *     summary: Get subscriber by ID
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Subscriber found
 */
subscriberRouter.get("/:id", authGuard, requireRoles(UserRole.SUPER_ADMIN, UserRole.EDITOR), getSubscriberByIdController);

/**
 * @openapi
 * /api/v1/subscribers/{id}:
 *   patch:
 *     tags: [Subscribers]
 *     summary: Update subscriber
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
 *             $ref: '#/components/schemas/UpdateSubscriberInput'
 *     responses:
 *       200:
 *         description: Subscriber updated
 */
subscriberRouter.patch("/:id", authGuard, requireRoles(UserRole.SUPER_ADMIN, UserRole.EDITOR), validate(updateSubscriberSchema), updateSubscriberController);

/**
 * @openapi
 * /api/v1/subscribers/{id}:
 *   delete:
 *     tags: [Subscribers]
 *     summary: Delete subscriber
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Subscriber deleted
 */
subscriberRouter.delete("/:id", authGuard, requireRoles(UserRole.SUPER_ADMIN), deleteSubscriberController);

export { subscriberRouter };
