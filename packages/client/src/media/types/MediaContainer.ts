import * as v from "valibot";

/**
 * Common Plex media container schema
 */
export const MediaContainerSchema = v.object({
  size: v.optional(v.number()),
  allowSync: v.optional(v.boolean()),
  identifier: v.optional(v.string()),
  mediaTagPrefix: v.optional(v.string()),
  mediaTagVersion: v.optional(v.number()),
});

export type MediaContainer = v.InferOutput<typeof MediaContainerSchema>;
