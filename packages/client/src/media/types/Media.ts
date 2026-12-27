import * as v from "valibot";

/**
 * Plex media schema
 */
export const MediaSchema = v.object({
  id: v.number(),
  duration: v.optional(v.number()),
  bitrate: v.optional(v.number()),
  width: v.optional(v.number()),
  height: v.optional(v.number()),
  aspectRatio: v.optional(v.number()),
  audioChannels: v.optional(v.number()),
  audioCodec: v.optional(v.string()),
  videoCodec: v.optional(v.string()),
  videoResolution: v.optional(v.string()),
  container: v.optional(v.string()),
  videoFrameRate: v.optional(v.string()),
  audioProfile: v.optional(v.string()),
  videoProfile: v.optional(v.string()),
});

export type Media = v.InferOutput<typeof MediaSchema>;
