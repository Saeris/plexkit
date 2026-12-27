import * as v from "valibot";
import { schema } from "../../validations/schema.js";

const _albumSchema = v.object({
  /** What to ask for it with. It's text, even though it looks like a number. */
  ratingKey: v.string(),
  /** It's empty for songs whose files don't say which album they're from. */
  title: v.string(),
  /** The artist. */
  parentTitle: v.optional(v.string()),
  parentRatingKey: v.optional(v.string()),
  year: v.optional(v.number()),
  /** As `2005-09-27`. */
  originallyAvailableAt: v.optional(v.string()),
  thumb: v.optional(v.string())
});

export interface Album extends v.InferOutput<typeof _albumSchema> {}

export const albumSchema = schema<Album>(_albumSchema);

const _albumsSchema = v.object({
  MediaContainer: v.object({
    size: v.optional(v.number()),
    offset: v.optional(v.number()),
    /** How many there are altogether, if only some were asked for. */
    totalSize: v.optional(v.number()),
    /** It isn't there at all when there are none. */
    Metadata: v.optional(v.array(albumSchema))
  })
});

export interface Albums extends v.InferOutput<typeof _albumsSchema> {}

export const albumsSchema = schema<Albums>(_albumsSchema);
