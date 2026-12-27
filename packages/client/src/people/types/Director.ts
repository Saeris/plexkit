import * as v from "valibot";

/**
 * Plex director schema
 */
export const DirectorSchema = v.object({
  tag: v.string(),
  id: v.optional(v.number()),
});

export type Director = v.InferOutput<typeof DirectorSchema>;
