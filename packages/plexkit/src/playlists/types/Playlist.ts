import * as v from "valibot";
import { metadataItemEntries } from "../../metadata/types/MetadataItem.js";
import { containerEntries } from "../../validations/container.js";
import { schema } from "../../validations/schema.js";

const _playlistSchema = v.object({
  ...metadataItemEntries,
  /** `audio`, `video` or `photo`. */
  playlistType: v.optional(v.string()),
  /** Whether it's a search. */
  smart: v.optional(v.boolean()),
  /** What a smart one searches for. */
  content: v.optional(v.string()),
  specialPlaylistType: v.optional(v.string()),
  /** Whether it can't be changed or deleted. */
  readOnly: v.optional(v.boolean())
});

export interface Playlist extends v.InferOutput<typeof _playlistSchema> {}

/** A list that someone made, or a search that's kept up to date. */
export const playlistSchema = schema<Playlist>(_playlistSchema);

const _playlistsSchema = v.object({
  MediaContainer: v.object({
    ...containerEntries,
    Metadata: v.optional(v.array(playlistSchema))
  })
});

export interface Playlists extends v.InferOutput<typeof _playlistsSchema> {}

export const playlistsSchema = schema<Playlists>(_playlistsSchema);

const _playlistItemSchema = v.object({
  ...metadataItemEntries,
  /** What to move or remove it with. A playlist can have the same item more than once. Those of a smart playlist have none. */
  playlistItemID: v.optional(v.number())
});

export interface PlaylistItem extends v.InferOutput<
  typeof _playlistItemSchema
> {}

export const playlistItemSchema = schema<PlaylistItem>(_playlistItemSchema);

const _playlistItemsSchema = v.object({
  MediaContainer: v.object({
    ...containerEntries,
    Metadata: v.optional(v.array(playlistItemSchema))
  })
});

export interface PlaylistItems extends v.InferOutput<
  typeof _playlistItemsSchema
> {}

export const playlistItemsSchema = schema<PlaylistItems>(_playlistItemsSchema);
