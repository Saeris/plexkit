import * as v from "valibot";

/**
 * Plex metadata base schema
 */
export const MetadataBaseSchema = v.object({
  ratingKey: v.string(),
  key: v.string(),
  guid: v.optional(v.string()),
  type: v.string(),
  title: v.string(),
  summary: v.optional(v.string()),
  index: v.optional(v.number()),
  thumb: v.optional(v.string()),
  art: v.optional(v.string()),
  addedAt: v.optional(v.number()),
  updatedAt: v.optional(v.number()),
});

export type MetadataBase = v.InferOutput<typeof MetadataBaseSchema>;
