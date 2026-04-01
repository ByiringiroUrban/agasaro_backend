import { Request, Response } from "express";
import { asyncHandler } from "../../../utils/async-handler";
import { getMe, loginUser, registerUser } from "../services/auth.service";

export const register = asyncHandler(async (req: Request, res: Response) => {
  const result = await registerUser(req.body);

  res.status(201).json({
    success: true,
    message: "Registration successful",
    data: result
  });
});

export const login = asyncHandler(async (req: Request, res: Response) => {
  const result = await loginUser(req.body);

  res.status(200).json({
    success: true,
    message: "Login successful",
    data: result
  });
});

export const me = asyncHandler(async (req: Request, res: Response) => {
  const user = await getMe(req.user!.id);

  res.status(200).json({
    success: true,
    data: user
  });
});
