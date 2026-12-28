import * as v from "valibot";
import { containerEntries } from "../../validations/container.js";
import { schema } from "../../validations/schema.js";

const _libraryTagSchema = v.object({
  id: v.optional(v.number()),
  /** What it's called. */
  tag: v.optional(v.string()),
  tagType: v.optional(v.number()),
  /** What plex.tv calls it, the same on every server. */
  tagKey: v.optional(v.string()),
  /** What to filter by for the items that have it. */
  filter: v.optional(v.string()),
  thumb: v.optional(v.string())
});

export interface LibraryTag extends v.InferOutput<typeof _libraryTagSchema> {}

/** A genre, a person or another tag that items in the libraries have. */
export const libraryTagSchema = schema<LibraryTag>(_libraryTagSchema);

const _libraryTagsSchema = v.object({
  MediaContainer: v.object({
    ...containerEntries,
    Directory: v.optional(v.array(libraryTagSchema))
  })
});

export interface LibraryTags extends v.InferOutput<typeof _libraryTagsSchema> {}

export const libraryTagsSchema = schema<LibraryTags>(_libraryTagsSchema);
