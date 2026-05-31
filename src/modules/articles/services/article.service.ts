import { ArticleStatus, UserRole } from "@prisma/client";
import { prisma } from "../../../db/prisma";
import { ApiError } from "../../../utils/api-error";
import { CreateArticleInput, UpdateArticleInput } from "../schemas/article.schema";

const assertAuthorAndCategory = async (author_id: string, category_id: string): Promise<void> => {
  const [author, category] = await Promise.all([
    prisma.user.findUnique({ where: { id: author_id } }),
    prisma.category.findUnique({ where: { id: category_id } })
  ]);

  if (!author) throw new ApiError(404, "Author not found");
  if (!category) throw new ApiError(404, "Category not found");
};

export const createArticle = async (payload: CreateArticleInput) => {
  await assertAuthorAndCategory(payload.author_id, payload.category_id);

  const publishedAt = payload.status === ArticleStatus.PUBLISHED
    ? (payload.published_at ? new Date(payload.published_at) : new Date())
    : (payload.published_at ? new Date(payload.published_at) : undefined);

  return prisma.article.create({
    data: {
      ...payload,
      published_at: publishedAt
    },
    include: {
      author: { select: { id: true, name: true, email: true, role: true } },
      category: true
    }
  });
};

export const getArticleBySlug = async (slug: string) => {
  const article = await prisma.article.findUnique({
    where: { slug },
    include: {
      author: { select: { id: true, name: true, email: true, role: true, bio: true, profile_picture: true } },
      category: true,
      comments: { where: { is_approved: true }, orderBy: { created_at: "desc" } }
    }
  });

  if (!article) throw new ApiError(404, "Article not found");
  return article;
};

export const listArticles = async (params: {
  page: number;
  limit: number;
  search?: string;
  status?: ArticleStatus;
  category_id?: string;
  category_slug?: string;
  author_id?: string;
  is_featured?: boolean;
}) => {
  const where = {
    ...(params.status ? { status: params.status } : {}),
    ...(params.category_id ? { category_id: params.category_id } : {}),
    ...(params.category_slug ? { category: { slug: params.category_slug } } : {}),
    ...(params.author_id ? { author_id: params.author_id } : {}),
    ...(params.is_featured !== undefined ? { is_featured: params.is_featured } : {}),
    ...(params.search
      ? {
          OR: [
            { title: { contains: params.search, mode: "insensitive" as const } },
            { summary: { contains: params.search, mode: "insensitive" as const } }
          ]
        }
      : {})
  };

  const [items, total] = await Promise.all([
    prisma.article.findMany({
      where,
      orderBy: { created_at: "desc" },
      skip: (params.page - 1) * params.limit,
      take: params.limit,
      include: {
        author: { select: { id: true, name: true, email: true, role: true } },
        category: true,
        comments: true
      }
    }),
    prisma.article.count({ where })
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

export const getArticleById = async (id: string) => {
  const article = await prisma.article.findUnique({
    where: { id },
    include: {
      author: { select: { id: true, name: true, email: true, role: true } },
      category: true,
      comments: true
    }
  });

  if (!article) throw new ApiError(404, "Article not found");
  return article;
};

const assertArticleWriteAccess = (role: UserRole | undefined, requesterId: string, articleAuthorId: string): void => {
  if (!role) throw new ApiError(401, "Unauthenticated");
  if (role === UserRole.SUPER_ADMIN || role === UserRole.EDITOR) return;
  if (role === UserRole.AUTHOR && requesterId === articleAuthorId) return;
  throw new ApiError(403, "Forbidden: you can only modify your own articles");
};

export const updateArticle = async (
  id: string,
  payload: UpdateArticleInput,
  actor: { userId: string; role?: UserRole }
) => {
  const existing = await getArticleById(id);
  assertArticleWriteAccess(actor.role, actor.userId, existing.author_id);

  if (payload.author_id && payload.category_id) {
    await assertAuthorAndCategory(payload.author_id, payload.category_id);
  } else if (payload.author_id) {
    const author = await prisma.user.findUnique({ where: { id: payload.author_id } });
    if (!author) throw new ApiError(404, "Author not found");
  } else if (payload.category_id) {
    const category = await prisma.category.findUnique({ where: { id: payload.category_id } });
    if (!category) throw new ApiError(404, "Category not found");
  }

  const data: Record<string, unknown> = { ...payload };
  if (payload.published_at !== undefined) {
    data.published_at = payload.published_at === null ? null : new Date(payload.published_at);
  }

  if (payload.status === ArticleStatus.PUBLISHED && payload.published_at === undefined) {
    data.published_at = new Date();
  }

  return prisma.article.update({
    where: { id },
    data,
    include: {
      author: { select: { id: true, name: true, email: true, role: true } },
      category: true
    }
  });
};

export const deleteArticle = async (id: string, actor: { userId: string; role?: UserRole }) => {
  const existing = await getArticleById(id);
  assertArticleWriteAccess(actor.role, actor.userId, existing.author_id);
  await prisma.article.delete({ where: { id } });
};
