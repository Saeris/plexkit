import * as v from "valibot";

/**
 * Plex writer schema
 */
export const WriterSchema = v.object({
  tag: v.string(),
  id: v.optional(v.number()),
});

export type Writer = v.InferOutput<typeof WriterSchema>;
