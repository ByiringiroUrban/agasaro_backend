import { z } from "zod";

const placementEnum = z.enum(["ARTICLE_SIDEBAR", "HOME_SECTION"]);

export const createAdvertisementSchema = z.object({
  title: z.string().min(2),
  placement: placementEnum.optional(),
  image_url: z.string().min(1).optional(),
  link_url: z.string().min(1).optional(),
  cta_title: z.string().optional(),
  cta_text: z.string().optional(),
  is_active: z.boolean().optional(),
  sort_order: z.number().int().optional()
});

export const updateAdvertisementSchema = z.object({
  title: z.string().min(2).optional(),
  placement: placementEnum.optional(),
  image_url: z.string().min(1).nullable().optional(),
  link_url: z.string().min(1).nullable().optional(),
  cta_title: z.string().nullable().optional(),
  cta_text: z.string().nullable().optional(),
  is_active: z.boolean().optional(),
  sort_order: z.number().int().optional()
});

export type CreateAdvertisementInput = z.infer<typeof createAdvertisementSchema>;
export type UpdateAdvertisementInput = z.infer<typeof updateAdvertisementSchema>;
