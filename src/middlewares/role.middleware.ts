import { NextFunction, Request, Response } from "express";
import { UserRole } from "@prisma/client";
import { ApiError } from "../utils/api-error";

export const requireRoles = (...roles: UserRole[]) => {
  return (req: Request, _res: Response, next: NextFunction): void => {
    const currentRole = req.user?.role;

    if (!currentRole) {
      throw new ApiError(401, "Unauthenticated");
    }

    if (!roles.includes(currentRole)) {
      throw new ApiError(403, "Forbidden: insufficient permissions");
    }

    next();
  };
};
