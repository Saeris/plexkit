import * as v from "valibot";

/**
 * Plex genre schema
 */
export const GenreSchema = v.object({
  tag: v.string(),
  id: v.optional(v.number()),
});

export type Genre = v.InferOutput<typeof GenreSchema>;
