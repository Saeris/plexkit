import * as v from "valibot";
import { MetadataBaseSchema } from "../../media/types/Metadata";
import { MediaSchema } from "../../media/types/Media";
import { GenreSchema } from "../../media/types/Genre";
import { RatingSchema } from "../../media/types/Rating";
import { DirectorSchema } from "../../people/types/Director";
import { WriterSchema } from "../../people/types/Writer";
import { RoleSchema } from "../../people/types/Role";

/**
 * Movie metadata schema
 */
export const MovieMetadataSchema = v.object({
  ...MetadataBaseSchema.entries,
  studio: v.optional(v.string()),
  contentRating: v.optional(v.string()),
  year: v.optional(v.number()),
  rating: v.optional(v.number()),
  audienceRating: v.optional(v.number()),
  duration: v.optional(v.number()),
  originallyAvailableAt: v.optional(v.string()),
  tagline: v.optional(v.string()),
  viewCount: v.optional(v.number()),
  lastViewedAt: v.optional(v.number()),
  primaryExtraKey: v.optional(v.string()),
  ratingImage: v.optional(v.string()),
  Media: v.optional(v.array(MediaSchema)),
  Genre: v.optional(v.array(GenreSchema)),
  Director: v.optional(v.array(DirectorSchema)),
  Writer: v.optional(v.array(WriterSchema)),
  Role: v.optional(v.array(RoleSchema)),
  Rating: v.optional(v.array(RatingSchema)),
});

export type MovieMetadata = v.InferOutput<typeof MovieMetadataSchema>;
