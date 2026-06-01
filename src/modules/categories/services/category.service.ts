import { prisma } from "../../../db/prisma";
import { ApiError } from "../../../utils/api-error";
import { CreateCategoryInput, UpdateCategoryInput } from "../schemas/category.schema";

export const createCategory = async (payload: CreateCategoryInput) => {
  return prisma.category.create({ data: payload });
};

export const listCategories = async (params: { page: number; limit: number; search?: string }) => {
  const where = params.search
    ? { OR: [{ name: { contains: params.search, mode: "insensitive" as const } }, { slug: { contains: params.search, mode: "insensitive" as const } }] }
    : {};

  const [items, total] = await Promise.all([
    prisma.category.findMany({
      where,
      orderBy: { created_at: "desc" },
      skip: (params.page - 1) * params.limit,
      take: params.limit,
      include: { _count: { select: { articles: true } } }
    }),
    prisma.category.count({ where })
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

export const getCategoryById = async (id: string) => {
  const category = await prisma.category.findUnique({ where: { id } });
  if (!category) throw new ApiError(404, "Category not found");
  return category;
};

export const updateCategory = async (id: string, payload: UpdateCategoryInput) => {
  await getCategoryById(id);
  return prisma.category.update({ where: { id }, data: payload });
};

export const deleteCategory = async (id: string) => {
  await getCategoryById(id);
  await prisma.category.delete({ where: { id } });
};
