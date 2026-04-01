import { Request, Response } from "express";
import { asyncHandler } from "../../../utils/async-handler";
import { parsePagination } from "../../../utils/pagination";
import {
  createComment,
  deleteComment,
  getCommentById,
  listComments,
  updateComment
} from "../services/comment.service";

export const createCommentController = asyncHandler(async (req: Request, res: Response) => {
  const data = await createComment(req.body);
  res.status(201).json({ success: true, data });
});

export const listCommentsController = asyncHandler(async (req: Request, res: Response) => {
  const { page, limit } = parsePagination(String(req.query.page ?? "1"), String(req.query.limit ?? "10"));
  const article_id = req.query.article_id ? String(req.query.article_id) : undefined;
  const is_approved = req.query.is_approved !== undefined ? String(req.query.is_approved) === "true" : undefined;

  const data = await listComments({ page, limit, article_id, is_approved });
  res.status(200).json({ success: true, data });
});

export const getCommentByIdController = asyncHandler(async (req: Request, res: Response) => {
  const data = await getCommentById(String(req.params.id));
  res.status(200).json({ success: true, data });
});

export const updateCommentController = asyncHandler(async (req: Request, res: Response) => {
  const data = await updateComment(String(req.params.id), req.body);
  res.status(200).json({ success: true, data });
});

export const deleteCommentController = asyncHandler(async (req: Request, res: Response) => {
  await deleteComment(String(req.params.id));
  res.status(200).json({ success: true, message: "Comment deleted" });
});
