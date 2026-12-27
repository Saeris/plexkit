import * as v from "valibot";

/**
 * Plex role (actor) schema
 */
export const RoleSchema = v.object({
  tag: v.string(),
  role: v.optional(v.string()),
  thumb: v.optional(v.string()),
  id: v.optional(v.number()),
});

export type Role = v.InferOutput<typeof RoleSchema>;
