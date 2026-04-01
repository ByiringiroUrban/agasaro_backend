import { prisma } from "../../../db/prisma";
import { ApiError } from "../../../utils/api-error";
import { CreateCommentInput, UpdateCommentInput } from "../schemas/comment.schema";

export const createComment = async (payload: CreateCommentInput) => {
  const article = await prisma.article.findUnique({ where: { id: payload.article_id } });
  if (!article) throw new ApiError(404, "Article not found");

  return prisma.comment.create({
    data: payload,
    include: { article: true }
  });
};

export const listComments = async (params: { page: number; limit: number; article_id?: string; is_approved?: boolean }) => {
  const where = {
    ...(params.article_id ? { article_id: params.article_id } : {}),
    ...(params.is_approved !== undefined ? { is_approved: params.is_approved } : {})
  };

  const [items, total] = await Promise.all([
    prisma.comment.findMany({
      where,
      orderBy: { created_at: "desc" },
      include: { article: true },
      skip: (params.page - 1) * params.limit,
      take: params.limit
    }),
    prisma.comment.count({ where })
  ]);

  return {
    items,
    meta: {
      page: params.page,
      limit: params.limit,
      total,
      totalPages: Math.ceil(total / params.limit)
    }
  };
};

export const getCommentById = async (id: string) => {
  const comment = await prisma.comment.findUnique({ where: { id }, include: { article: true } });
  if (!comment) throw new ApiError(404, "Comment not found");
  return comment;
};

export const updateComment = async (id: string, payload: UpdateCommentInput) => {
  await getCommentById(id);
  return prisma.comment.update({ where: { id }, data: payload, include: { article: true } });
};

export const deleteComment = async (id: string) => {
  await getCommentById(id);
  await prisma.comment.delete({ where: { id } });
};
