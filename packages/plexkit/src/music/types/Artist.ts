import * as v from "valibot";
import { schema } from "../../validations/schema.js";

const _artistSchema = v.object({
  /** What to ask for it with. It's text, even though it looks like a number. */
  ratingKey: v.string(),
  title: v.string(),
  thumb: v.optional(v.string())
});

export interface Artist extends v.InferOutput<typeof _artistSchema> {}

export const artistSchema = schema<Artist>(_artistSchema);

const _artistsSchema = v.object({
  MediaContainer: v.object({
    size: v.optional(v.number()),
    offset: v.optional(v.number()),
    /** How many there are altogether, if only some were asked for. */
    totalSize: v.optional(v.number()),
    /** It isn't there at all when there are none. */
    Metadata: v.optional(v.array(artistSchema))
  })
});

export interface Artists extends v.InferOutput<typeof _artistsSchema> {}

export const artistsSchema = schema<Artists>(_artistsSchema);
