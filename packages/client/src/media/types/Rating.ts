import * as v from "valibot";

/**
 * Plex rating schema
 */
export const RatingSchema = v.object({
  image: v.string(),
  value: v.number(),
  type: v.string(),
});

export type Rating = v.InferOutput<typeof RatingSchema>;
