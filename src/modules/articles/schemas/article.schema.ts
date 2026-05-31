import { ArticleContentType, ArticleStatus } from "@prisma/client";
import { z } from "zod";

const mediaUrlSchema = z.string().min(1).optional();

export const createArticleSchema = z.object({
  title: z.string().min(3),
  slug: z.string().min(3),
  content: z.string().min(10),
  summary: z.string().optional(),
  featured_image_url: mediaUrlSchema,
  video_url: mediaUrlSchema,
  content_type: z.nativeEnum(ArticleContentType).optional(),
  is_featured: z.boolean().optional(),
  author_id: z.string().min(1),
  category_id: z.string().min(1),
  status: z.nativeEnum(ArticleStatus).optional(),
  published_at: z.iso.datetime().optional(),
  views_count: z.number().int().min(0).optional()
});

export const updateArticleSchema = z.object({
  title: z.string().min(3).optional(),
  slug: z.string().min(3).optional(),
  content: z.string().min(10).optional(),
  summary: z.string().nullable().optional(),
  featured_image_url: z.string().min(1).nullable().optional(),
  video_url: z.string().min(1).nullable().optional(),
  content_type: z.nativeEnum(ArticleContentType).optional(),
  is_featured: z.boolean().optional(),
  author_id: z.string().optional(),
  category_id: z.string().optional(),
  status: z.nativeEnum(ArticleStatus).optional(),
  published_at: z.union([z.iso.datetime(), z.null()]).optional(),
  views_count: z.number().int().min(0).optional()
});

export type CreateArticleInput = z.infer<typeof createArticleSchema>;
export type UpdateArticleInput = z.infer<typeof updateArticleSchema>;
