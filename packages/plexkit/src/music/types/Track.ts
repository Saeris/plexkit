import * as v from "valibot";
import { mediaSchema } from "../../media/types/Media.js";
import { schema } from "../../validations/schema.js";

const _trackSchema = v.object({
  /** What to ask for it with. It's text, even though it looks like a number. */
  ratingKey: v.string(),
  key: v.optional(v.string()),
  /** The same on every server, if Plex knows the song. */
  guid: v.optional(v.string()),
  title: v.string(),
  /** Who performs it, when that isn't the artist of the album. */
  originalTitle: v.optional(v.string()),
  /** The album. Files without that tag have none. */
  parentTitle: v.optional(v.string()),
  parentRatingKey: v.optional(v.string()),
  parentYear: v.optional(v.number()),
  /** The artist of the album. */
  grandparentTitle: v.optional(v.string()),
  grandparentRatingKey: v.optional(v.string()),
  /** The number on its disc, and that of the disc. */
  index: v.optional(v.number()),
  parentIndex: v.optional(v.number()),
  /** In milliseconds. */
  duration: v.optional(v.number()),
  /** Where the cover of the album is. */
  parentThumb: v.optional(v.string()),
  thumb: v.optional(v.string()),
  /** In seconds. */
  addedAt: v.optional(v.number()),
  updatedAt: v.optional(v.number()),
  Media: v.optional(v.array(mediaSchema))
});

export interface Track extends v.InferOutput<typeof _trackSchema> {}

/** A song. */
export const trackSchema = schema<Track>(_trackSchema);

const _tracksSchema = v.object({
  MediaContainer: v.object({
    size: v.optional(v.number()),
    offset: v.optional(v.number()),
    /** How many there are altogether, if only some were asked for. */
    totalSize: v.optional(v.number()),
    /** It isn't there at all when there are none. */
    Metadata: v.optional(v.array(trackSchema))
  })
});

export interface Tracks extends v.InferOutput<typeof _tracksSchema> {}

export const tracksSchema = schema<Tracks>(_tracksSchema);
