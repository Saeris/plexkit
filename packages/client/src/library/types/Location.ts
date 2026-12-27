import * as v from "valibot";

/**
 * Library section location schema
 */
export const LocationSchema = v.object({
  id: v.number(),
  path: v.string(),
});

export type Location = v.InferOutput<typeof LocationSchema>;
