import type { UploadApiResponse } from "cloudinary";
import { cloudinary } from "../../../config/cloudinary";
import { isCloudinaryConfigured } from "../../../config/env";
import { ApiError } from "../../../utils/api-error";

type UploadResourceType = "image" | "video" | "auto";

const IMAGE_MIME = new Set(["image/jpeg", "image/png", "image/webp", "image/gif", "image/avif"]);
const VIDEO_MIME = new Set(["video/mp4", "video/webm", "video/quicktime", "video/x-msvideo"]);

function resolveResourceType(mimetype: string, requested: UploadResourceType): UploadResourceType {
  if (requested !== "auto") return requested;
  if (IMAGE_MIME.has(mimetype)) return "image";
  if (VIDEO_MIME.has(mimetype)) return "video";
  throw new ApiError(400, "Unsupported file type. Use JPEG, PNG, WebP, GIF, MP4, WebM, or MOV.");
}

export async function uploadMediaFile(
  file: Express.Multer.File,
  requestedType: UploadResourceType = "auto"
): Promise<{ url: string; public_id: string; resource_type: string; bytes: number }> {
  if (!isCloudinaryConfigured) {
    throw new ApiError(503, "Cloudinary is not configured on the server");
  }

  const resourceType = resolveResourceType(file.mimetype, requestedType);

  const result = await new Promise<UploadApiResponse>((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder: `agasaro/${resourceType === "video" ? "videos" : "images"}`,
        resource_type: resourceType,
        use_filename: true,
        unique_filename: true,
        overwrite: false
      },
      (error, uploadResult) => {
        if (error || !uploadResult) {
          reject(error ?? new Error("Cloudinary upload failed"));
          return;
        }
        resolve(uploadResult);
      }
    );

    stream.end(file.buffer);
  });

  return {
    url: result.secure_url,
    public_id: result.public_id,
    resource_type: result.resource_type,
    bytes: result.bytes
  };
}
