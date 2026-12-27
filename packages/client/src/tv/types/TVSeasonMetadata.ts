import * as v from "valibot";
import { MetadataBaseSchema } from "../../media/types/Metadata";

/**
 * TV season metadata schema
 */
export const TVSeasonMetadataSchema = v.object({
  ...MetadataBaseSchema.entries,
  parentRatingKey: v.optional(v.string()),
  parentKey: v.optional(v.string()),
  parentTitle: v.optional(v.string()),
  parentThumb: v.optional(v.string()),
  leafCount: v.optional(v.number()),
  viewedLeafCount: v.optional(v.number()),
  year: v.optional(v.number()),
});

export type TVSeasonMetadata = v.InferOutput<typeof TVSeasonMetadataSchema>;
