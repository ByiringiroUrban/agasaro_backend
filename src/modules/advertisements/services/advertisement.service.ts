import { AdPlacement } from "@prisma/client";
import { prisma } from "../../../db/prisma";
import { ApiError } from "../../../utils/api-error";
import { CreateAdvertisementInput, UpdateAdvertisementInput } from "../schemas/advertisement.schema";

export const createAdvertisement = async (payload: CreateAdvertisementInput) => {
  return prisma.advertisement.create({ data: payload });
};

export const listAdvertisements = async (params: {
  page: number;
  limit: number;
  placement?: AdPlacement;
  active_only?: boolean;
}) => {
  const where = {
    ...(params.placement ? { placement: params.placement } : {}),
    ...(params.active_only ? { is_active: true } : {})
  };

  const [items, total] = await Promise.all([
    prisma.advertisement.findMany({
      where,
      orderBy: [{ sort_order: "asc" }, { created_at: "desc" }],
      skip: (params.page - 1) * params.limit,
      take: params.limit
    }),
    prisma.advertisement.count({ where })
  ]);

  return {
    items,
    meta: { page: params.page, limit: params.limit, total, totalPages: Math.ceil(total / params.limit) }
  };
};

export const getAdvertisementById = async (id: string) => {
  const ad = await prisma.advertisement.findUnique({ where: { id } });
  if (!ad) throw new ApiError(404, "Advertisement not found");
  return ad;
};

export const updateAdvertisement = async (id: string, payload: UpdateAdvertisementInput) => {
  await getAdvertisementById(id);
  return prisma.advertisement.update({ where: { id }, data: payload });
};

export const deleteAdvertisement = async (id: string) => {
  await getAdvertisementById(id);
  await prisma.advertisement.delete({ where: { id } });
};
