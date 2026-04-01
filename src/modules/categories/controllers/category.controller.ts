import { Request, Response } from "express";
import { asyncHandler } from "../../../utils/async-handler";
import { parsePagination } from "../../../utils/pagination";
import {
  createCategory,
  deleteCategory,
  getCategoryById,
  listCategories,
  updateCategory
} from "../services/category.service";

export const createCategoryController = asyncHandler(async (req: Request, res: Response) => {
  const data = await createCategory(req.body);
  res.status(201).json({ success: true, data });
});

export const listCategoriesController = asyncHandler(async (req: Request, res: Response) => {
  const { page, limit } = parsePagination(String(req.query.page ?? "1"), String(req.query.limit ?? "10"));
  const search = req.query.search ? String(req.query.search) : undefined;
  const data = await listCategories({ page, limit, search });
  res.status(200).json({ success: true, data });
});

export const getCategoryByIdController = asyncHandler(async (req: Request, res: Response) => {
  const data = await getCategoryById(String(req.params.id));
  res.status(200).json({ success: true, data });
});

export const updateCategoryController = asyncHandler(async (req: Request, res: Response) => {
  const data = await updateCategory(String(req.params.id), req.body);
  res.status(200).json({ success: true, data });
});

export const deleteCategoryController = asyncHandler(async (req: Request, res: Response) => {
  await deleteCategory(String(req.params.id));
  res.status(200).json({ success: true, message: "Category deleted" });
});
