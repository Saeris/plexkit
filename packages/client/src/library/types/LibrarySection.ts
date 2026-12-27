import * as v from "valibot";
import { LocationSchema } from "./Location";

/**
 * Library section schema
 */
export const LibrarySectionSchema = v.object({
  allowSync: v.boolean(),
  art: v.string(),
  composite: v.string(),
  filters: v.boolean(),
  refreshing: v.boolean(),
  thumb: v.string(),
  key: v.string(),
  type: v.string(),
  title: v.string(),
  agent: v.string(),
  scanner: v.string(),
  language: v.string(),
  uuid: v.string(),
  updatedAt: v.number(),
  createdAt: v.number(),
  scannedAt: v.number(),
  content: v.boolean(),
  directory: v.boolean(),
  contentChangedAt: v.number(),
  hidden: v.number(),
  Location: v.optional(v.array(LocationSchema)),
});

export type LibrarySection = v.InferOutput<typeof LibrarySectionSchema>;
