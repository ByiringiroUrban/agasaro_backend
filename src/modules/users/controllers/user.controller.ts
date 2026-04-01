import { UserRole } from "@prisma/client";
import { Request, Response } from "express";
import { parsePagination } from "../../../utils/pagination";
import { asyncHandler } from "../../../utils/async-handler";
import { createUser, deleteUser, getUserById, listUsers, updateUser } from "../services/user.service";

export const createUserController = asyncHandler(async (req: Request, res: Response) => {
  const data = await createUser(req.body);
  res.status(201).json({ success: true, data });
});

export const listUsersController = asyncHandler(async (req: Request, res: Response) => {
  const { page, limit } = parsePagination(String(req.query.page ?? "1"), String(req.query.limit ?? "10"));
  const search = req.query.search ? String(req.query.search) : undefined;
  const role = req.query.role ? (String(req.query.role) as UserRole) : undefined;

  const data = await listUsers({ page, limit, search, role });
  res.status(200).json({ success: true, data });
});

export const getUserByIdController = asyncHandler(async (req: Request, res: Response) => {
  const data = await getUserById(String(req.params.id));
  res.status(200).json({ success: true, data });
});

export const updateUserController = asyncHandler(async (req: Request, res: Response) => {
  const data = await updateUser(String(req.params.id), req.body);
  res.status(200).json({ success: true, data });
});

export const deleteUserController = asyncHandler(async (req: Request, res: Response) => {
  await deleteUser(String(req.params.id));
  res.status(200).json({ success: true, message: "User deleted" });
});
