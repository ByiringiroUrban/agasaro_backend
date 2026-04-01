import bcrypt from "bcryptjs";
import { UserRole } from "@prisma/client";
import { env } from "../../../config/env";
import { prisma } from "../../../db/prisma";
import { ApiError } from "../../../utils/api-error";
import { CreateUserInput, UpdateUserInput } from "../schemas/user.schema";

export const createUser = async (payload: CreateUserInput) => {
  const existing = await prisma.user.findUnique({ where: { email: payload.email } });

  if (existing) {
    throw new ApiError(409, "Email is already registered");
  }

  const password_hash = await bcrypt.hash(payload.password, env.BCRYPT_SALT_ROUNDS);

  return prisma.user.create({
    data: {
      name: payload.name,
      email: payload.email,
      password_hash,
      role: payload.role ?? UserRole.AUTHOR,
      bio: payload.bio,
      profile_picture: payload.profile_picture,
      social_links: payload.social_links
    },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      bio: true,
      profile_picture: true,
      social_links: true,
      created_at: true,
      updated_at: true
    }
  });
};

export const listUsers = async (params: { page: number; limit: number; search?: string; role?: UserRole }) => {
  const where = {
    ...(params.role ? { role: params.role } : {}),
    ...(params.search
      ? {
          OR: [
            { name: { contains: params.search, mode: "insensitive" as const } },
            { email: { contains: params.search, mode: "insensitive" as const } }
          ]
        }
      : {})
  };

  const [items, total] = await Promise.all([
    prisma.user.findMany({
      where,
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        bio: true,
        profile_picture: true,
        social_links: true,
        created_at: true,
        updated_at: true
      },
      orderBy: { created_at: "desc" },
      skip: (params.page - 1) * params.limit,
      take: params.limit
    }),
    prisma.user.count({ where })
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

export const getUserById = async (id: string) => {
  const user = await prisma.user.findUnique({
    where: { id },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      bio: true,
      profile_picture: true,
      social_links: true,
      created_at: true,
      updated_at: true
    }
  });

  if (!user) throw new ApiError(404, "User not found");
  return user;
};

export const updateUser = async (id: string, payload: UpdateUserInput) => {
  await getUserById(id);

  const data: Record<string, unknown> = { ...payload };

  if (payload.password) {
    data.password_hash = await bcrypt.hash(payload.password, env.BCRYPT_SALT_ROUNDS);
    delete data.password;
  }

  return prisma.user.update({
    where: { id },
    data,
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      bio: true,
      profile_picture: true,
      social_links: true,
      created_at: true,
      updated_at: true
    }
  });
};

export const deleteUser = async (id: string) => {
  await getUserById(id);
  await prisma.user.delete({ where: { id } });
};
