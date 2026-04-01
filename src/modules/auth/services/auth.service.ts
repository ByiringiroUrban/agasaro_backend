import bcrypt from "bcryptjs";
import jwt, { SignOptions } from "jsonwebtoken";
import { UserRole } from "@prisma/client";
import { env } from "../../../config/env";
import { prisma } from "../../../db/prisma";
import { ApiError } from "../../../utils/api-error";
import { LoginInput, RegisterInput } from "../schemas/auth.schema";

const createAccessToken = (id: string, email: string, role: UserRole): string => {
  const signOptions: SignOptions = {
    subject: id,
    expiresIn: env.JWT_ACCESS_EXPIRES_IN as SignOptions["expiresIn"]
  };

  return jwt.sign({ email, role }, env.JWT_ACCESS_SECRET, {
    ...signOptions
  });
};

export const registerUser = async (payload: RegisterInput) => {
  const existingUser = await prisma.user.findUnique({ where: { email: payload.email } });

  if (existingUser) {
    throw new ApiError(409, "Email is already registered");
  }

  const hashedPassword = await bcrypt.hash(payload.password, env.BCRYPT_SALT_ROUNDS);

  const user = await prisma.user.create({
    data: {
      name: payload.name,
      email: payload.email,
      password_hash: hashedPassword,
      role: UserRole.AUTHOR
    },
    select: {
      id: true,
      email: true,
      name: true,
      role: true,
      created_at: true
    }
  });

  const accessToken = createAccessToken(user.id, user.email, user.role);

  return {
    user,
    accessToken
  };
};

export const loginUser = async (payload: LoginInput) => {
  const user = await prisma.user.findUnique({ where: { email: payload.email } });

  if (!user) {
    throw new ApiError(401, "Invalid email or password");
  }

  const passwordMatches = await bcrypt.compare(payload.password, user.password_hash);

  if (!passwordMatches) {
    throw new ApiError(401, "Invalid email or password");
  }

  const accessToken = createAccessToken(user.id, user.email, user.role);

  return {
    user: {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
      created_at: user.created_at
    },
    accessToken
  };
};

export const getMe = async (userId: string) => {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: {
      id: true,
      email: true,
      name: true,
      role: true,
      bio: true,
      profile_picture: true,
      social_links: true,
      created_at: true,
      updated_at: true
    }
  });

  if (!user) {
    throw new ApiError(404, "User not found");
  }

  return user;
};
