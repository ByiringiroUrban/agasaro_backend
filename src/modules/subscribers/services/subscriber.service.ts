import { prisma } from "../../../db/prisma";
import { ApiError } from "../../../utils/api-error";
import { CreateSubscriberInput, UpdateSubscriberInput } from "../schemas/subscriber.schema";

export const createSubscriber = async (payload: CreateSubscriberInput) => {
  return prisma.subscriber.create({ data: payload });
};

export const listSubscribers = async (params: { page: number; limit: number; search?: string; is_active?: boolean }) => {
  const where = {
    ...(params.search ? { email: { contains: params.search, mode: "insensitive" as const } } : {}),
    ...(params.is_active !== undefined ? { is_active: params.is_active } : {})
  };

  const [items, total] = await Promise.all([
    prisma.subscriber.findMany({
      where,
      orderBy: { subscribed_at: "desc" },
      skip: (params.page - 1) * params.limit,
      take: params.limit
    }),
    prisma.subscriber.count({ where })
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

export const getSubscriberById = async (id: string) => {
  const subscriber = await prisma.subscriber.findUnique({ where: { id } });
  if (!subscriber) throw new ApiError(404, "Subscriber not found");
  return subscriber;
};

export const updateSubscriber = async (id: string, payload: UpdateSubscriberInput) => {
  await getSubscriberById(id);
  return prisma.subscriber.update({ where: { id }, data: payload });
};

export const deleteSubscriber = async (id: string) => {
  await getSubscriberById(id);
  await prisma.subscriber.delete({ where: { id } });
};
