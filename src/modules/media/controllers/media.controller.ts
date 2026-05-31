import { Request, Response } from "express";
import { asyncHandler } from "../../../utils/async-handler";
import { uploadMediaFile } from "../services/media.service";

export const uploadMediaController = asyncHandler(async (req: Request, res: Response) => {
  if (!req.file) {
    res.status(400).json({ success: false, message: "No file uploaded. Use field name 'file'." });
    return;
  }

  const requested = (req.body.resource_type as "image" | "video" | "auto") || "auto";
  const uploaded = await uploadMediaFile(req.file, requested);

  res.status(201).json({
    success: true,
    message: "File uploaded successfully",
    data: uploaded
  });
});
