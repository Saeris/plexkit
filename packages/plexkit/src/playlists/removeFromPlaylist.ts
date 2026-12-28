import * as v from "valibot";
import type { Playlists } from "./types/Playlist.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";
import { toSegment } from "../utils/toSegment.js";

export const removeFromPlaylistSchema = v.object({
  /** The `ratingKey` of the playlist. */
  playlistId: v.string(),
  /** The `playlistItemID` of a `PlaylistItem`. */
  playlistItemId: v.number()
});

/**
 * ### [Take an item out of a playlist](https://developer.plex.tv/pms/#tag/Library-Playlists/operation/playlistDeleteItemsGenerator)
 *
 * **DELETE** `/playlists/{playlistId}/items/{playlistItemId}`
 *
 * The item itself stays. Not for smart playlists.
 */
export const removeFromPlaylist: Fetcher<
  typeof removeFromPlaylistSchema,
  Playlists
> = async ({ playlistId, playlistItemId }, options) =>
  request(
    `server`,
    `/playlists/${toSegment(playlistId)}/items/${playlistItemId}`,
    { method: `DELETE` },
    options
  );
