import * as v from "valibot";
import { containerEntries } from "../../validations/container.js";
import { schema } from "../../validations/schema.js";

const _libraryDirectorySchema = v.object({
  key: v.optional(v.string()),
  title: v.optional(v.string()),
  type: v.optional(v.string()),
  thumb: v.optional(v.string()),
  art: v.optional(v.string()),
  /** What to call it in a query. */
  filter: v.optional(v.string()),
  /** What its values are: `string`, `integer` or `boolean`. */
  filterType: v.optional(v.string()),
  /** `asc` or `desc`, for a way to sort. */
  defaultDirection: v.optional(v.string()),
  /** Which direction a library is sorted in, if this is what it's sorted by. */
  default: v.optional(v.string()),
  /** What to sort by for the other direction. */
  descKey: v.optional(v.string()),
  firstCharacterKey: v.optional(v.string()),
  fastKey: v.optional(v.string()),
  /** How many items there are. */
  size: v.optional(v.number()),
  secondary: v.optional(v.boolean()),
  prompt: v.optional(v.string()),
  search: v.optional(v.boolean())
});

export interface LibraryDirectory extends v.InferOutput<
  typeof _libraryDirectorySchema
> {}

/** Something to browse or filter a library by, such as a genre, a codec or a way to sort. */
export const libraryDirectorySchema = schema<LibraryDirectory>(
  _libraryDirectorySchema
);

const _libraryDirectoriesSchema = v.object({
  MediaContainer: v.object({
    ...containerEntries,
    Directory: v.optional(v.array(libraryDirectorySchema))
  })
});

export interface LibraryDirectories extends v.InferOutput<
  typeof _libraryDirectoriesSchema
> {}

export const libraryDirectoriesSchema = schema<LibraryDirectories>(
  _libraryDirectoriesSchema
);
