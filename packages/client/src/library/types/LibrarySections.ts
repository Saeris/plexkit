import * as v from "valibot";
import { MediaContainerSchema } from "../../media/types/MediaContainer";
import { LibrarySectionSchema } from "./LibrarySection";

/**
 * Library sections response schema
 */
export const LibrarySectionsResponseSchema = v.object({
  MediaContainer: v.object({
    ...MediaContainerSchema.entries,
    Directory: v.optional(v.array(LibrarySectionSchema)),
  }),
});

export type LibrarySectionsResponse = v.InferOutput<typeof LibrarySectionsResponseSchema>;
