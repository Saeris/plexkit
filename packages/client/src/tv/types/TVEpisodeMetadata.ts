import * as v from "valibot";
import { MetadataBaseSchema } from "../../media/types/Metadata";
import { MediaSchema } from "../../media/types/Media";

/**
 * TV episode metadata schema
 */
export const TVEpisodeMetadataSchema = v.object({
  ...MetadataBaseSchema.entries,
  parentRatingKey: v.optional(v.string()),
  grandparentRatingKey: v.optional(v.string()),
  parentKey: v.optional(v.string()),
  grandparentKey: v.optional(v.string()),
  grandparentTitle: v.optional(v.string()),
  parentTitle: v.optional(v.string()),
  contentRating: v.optional(v.string()),
  year: v.optional(v.number()),
  parentIndex: v.optional(v.number()),
  rating: v.optional(v.number()),
  duration: v.optional(v.number()),
  originallyAvailableAt: v.optional(v.string()),
  viewCount: v.optional(v.number()),
  lastViewedAt: v.optional(v.number()),
  Media: v.optional(v.array(MediaSchema)),
});

export type TVEpisodeMetadata = v.InferOutput<typeof TVEpisodeMetadataSchema>;
