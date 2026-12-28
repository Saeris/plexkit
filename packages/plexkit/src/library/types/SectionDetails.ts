import * as v from "valibot";
import { libraryDirectorySchema } from "./LibraryDirectory.js";
import { schema } from "../../validations/schema.js";

const _sectionDetailsSchema = v.object({
  MediaContainer: v.object({
    size: v.optional(v.number()),
    librarySectionID: v.optional(v.number()),
    identifier: v.optional(v.string()),
    /** What the library is called. */
    title1: v.optional(v.string()),
    allowSync: v.optional(v.boolean()),
    art: v.optional(v.string()),
    thumb: v.optional(v.string()),
    content: v.optional(v.string()),
    viewGroup: v.optional(v.string()),
    viewMode: v.optional(v.number()),
    sortAsc: v.optional(v.boolean()),
    Directory: v.optional(v.array(libraryDirectorySchema))
  })
});

export interface SectionDetails extends v.InferOutput<
  typeof _sectionDetailsSchema
> {}

/** What there is to browse in a library. */
export const sectionDetailsSchema = schema<SectionDetails>(
  _sectionDetailsSchema
);
