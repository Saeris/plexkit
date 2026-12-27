import * as v from "valibot";
import { MetadataBaseSchema } from "../../media/types/Metadata";
import { GenreSchema } from "../../media/types/Genre";
import { RoleSchema } from "../../people/types/Role";

/**
 * TV show metadata schema
 */
export const TVShowMetadataSchema = v.object({
  ...MetadataBaseSchema.entries,
  studio: v.optional(v.string()),
  contentRating: v.optional(v.string()),
  year: v.optional(v.number()),
  rating: v.optional(v.number()),
  leafCount: v.optional(v.number()),
  viewedLeafCount: v.optional(v.number()),
  childCount: v.optional(v.number()),
  duration: v.optional(v.number()),
  originallyAvailableAt: v.optional(v.string()),
  theme: v.optional(v.string()),
  banner: v.optional(v.string()),
  Genre: v.optional(v.array(GenreSchema)),
  Role: v.optional(v.array(RoleSchema)),
});

export type TVShowMetadata = v.InferOutput<typeof TVShowMetadataSchema>;
