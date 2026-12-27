import * as v from "valibot";
import { mediaSchema } from "../../media/types/Media.js";
import { schema } from "../../validations/schema.js";

const _searchResultSchema = v.object({
  /** Something that was found because of what it's called has one. Those that are only a way to filter, such as a genre, don't. */
  ratingKey: v.optional(v.string()),
  /** `artist`, `album` or `track`, or something else that isn't music. */
  type: v.optional(v.string()),
  title: v.optional(v.string()),
  librarySectionID: v.optional(v.union([v.number(), v.string()])),
  originalTitle: v.optional(v.string()),
  parentTitle: v.optional(v.string()),
  parentRatingKey: v.optional(v.string()),
  grandparentTitle: v.optional(v.string()),
  grandparentRatingKey: v.optional(v.string()),
  index: v.optional(v.number()),
  duration: v.optional(v.number()),
  thumb: v.optional(v.string()),
  Media: v.optional(v.array(mediaSchema))
});

export interface SearchResult extends v.InferOutput<
  typeof _searchResultSchema
> {}

export const searchResultSchema = schema<SearchResult>(_searchResultSchema);

const _hubSchema = v.object({
  /** What kind of results it has, as in `SearchResult`. */
  type: v.string(),
  title: v.optional(v.string()),
  size: v.optional(v.number()),
  /** Whether there would be more with a higher `limit`. */
  more: v.optional(v.boolean()),
  Metadata: v.optional(v.array(searchResultSchema))
});

export interface Hub extends v.InferOutput<typeof _hubSchema> {}

/** What Plex calls a row of results of the same kind. */
export const hubSchema = schema<Hub>(_hubSchema);

const _hubsSchema = v.object({
  MediaContainer: v.object({
    size: v.optional(v.number()),
    Hub: v.optional(v.array(hubSchema))
  })
});

export interface Hubs extends v.InferOutput<typeof _hubsSchema> {}

export const hubsSchema = schema<Hubs>(_hubsSchema);
