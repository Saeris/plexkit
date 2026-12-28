import * as v from "valibot";
import type { Playlists } from "./types/Playlist.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";
import { toSegment } from "../utils/toSegment.js";

export const movePlaylistItemSchema = v.object({
  /** The `ratingKey` of the playlist. */
  playlistId: v.string(),
  /** The `playlistItemID` of a `PlaylistItem`. */
  playlistItemId: v.number(),
  /** The one to put it after. It goes first if there's none. */
  after: v.exactOptional(v.number())
});

/**
 * ### [Put an item somewhere else in a playlist](https://developer.plex.tv/pms/#tag/Library-Playlists/operation/playlistPutItemsMove)
 *
 * **PUT** `/playlists/{playlistId}/items/{playlistItemId}/move`
 *
 * Not for smart playlists.
 */
export const movePlaylistItem: Fetcher<
  typeof movePlaylistItemSchema,
  Playlists
> = async ({ playlistId, playlistItemId, after }, options) =>
  request(
    `server`,
    `/playlists/${toSegment(playlistId)}/items/${playlistItemId}/move`,
    { method: `PUT`, params: { after } },
    options
  );
