import { ArticleStatus } from "@prisma/client";
import { Request, Response } from "express";
import { asyncHandler } from "../../../utils/async-handler";
import { parsePagination } from "../../../utils/pagination";
import {
  createArticle,
  deleteArticle,
  getArticleById,
  getArticleBySlug,
  listArticles,
  updateArticle
} from "../services/article.service";

export const createArticleController = asyncHandler(async (req: Request, res: Response) => {
  const data = await createArticle(req.body);
  res.status(201).json({ success: true, data });
});

export const listArticlesController = asyncHandler(async (req: Request, res: Response) => {
  const { page, limit } = parsePagination(String(req.query.page ?? "1"), String(req.query.limit ?? "10"));
  const search = req.query.search ? String(req.query.search) : undefined;
  const status = req.query.status ? (String(req.query.status) as ArticleStatus) : undefined;
  const category_id = req.query.category_id ? String(req.query.category_id) : undefined;
  const category_slug = req.query.category_slug ? String(req.query.category_slug) : undefined;
  const author_id = req.query.author_id ? String(req.query.author_id) : undefined;
  const is_featured =
    req.query.is_featured === "true" ? true : req.query.is_featured === "false" ? false : undefined;

  const data = await listArticles({
    page,
    limit,
    search,
    status,
    category_id,
    category_slug,
    author_id,
    is_featured
  });
  res.status(200).json({ success: true, data });
});

export const getArticleBySlugController = asyncHandler(async (req: Request, res: Response) => {
  const data = await getArticleBySlug(String(req.params.slug));
  res.status(200).json({ success: true, data });
});

export const getArticleByIdController = asyncHandler(async (req: Request, res: Response) => {
  const data = await getArticleById(String(req.params.id));
  res.status(200).json({ success: true, data });
});

export const updateArticleController = asyncHandler(async (req: Request, res: Response) => {
  const data = await updateArticle(String(req.params.id), req.body, {
    userId: req.user!.id,
    role: req.user!.role
  });
  res.status(200).json({ success: true, data });
});

export const deleteArticleController = asyncHandler(async (req: Request, res: Response) => {
  await deleteArticle(String(req.params.id), {
    userId: req.user!.id,
    role: req.user!.role
  });
  res.status(200).json({ success: true, message: "Article deleted" });
});
