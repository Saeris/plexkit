import * as v from "valibot";
import { containerEntries } from "../../validations/container.js";
import { schema } from "../../validations/schema.js";

const _artworkSchema = v.object({
  title: v.optional(v.string()),
  type: v.optional(v.string()),
  /** Where the picture is. */
  key: v.optional(v.string())
});

export interface Artwork extends v.InferOutput<typeof _artworkSchema> {}

/** A picture of something in a library. */
export const artworkSchema = schema<Artwork>(_artworkSchema);

const _artworksSchema = v.object({
  MediaContainer: v.object({
    ...containerEntries,
    Metadata: v.optional(v.array(artworkSchema))
  })
});

export interface Artworks extends v.InferOutput<typeof _artworksSchema> {}

export const artworksSchema = schema<Artworks>(_artworksSchema);
