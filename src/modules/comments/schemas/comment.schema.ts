import { z } from "zod";

export const createCommentSchema = z.object({
  article_id: z.string().min(1),
  user_name: z.string().min(2),
  email: z.string().email().toLowerCase(),
  comment_text: z.string().min(2),
  is_approved: z.boolean().optional()
});

export const updateCommentSchema = z.object({
  user_name: z.string().min(2).optional(),
  email: z.string().email().toLowerCase().optional(),
  comment_text: z.string().min(2).optional(),
  is_approved: z.boolean().optional()
});

export type CreateCommentInput = z.infer<typeof createCommentSchema>;
export type UpdateCommentInput = z.infer<typeof updateCommentSchema>;
