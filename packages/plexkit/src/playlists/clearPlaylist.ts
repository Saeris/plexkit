import * as v from "valibot";
import type { Playlists } from "./types/Playlist.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";
import { toSegment } from "../utils/toSegment.js";

export const clearPlaylistSchema = v.object({
  /** The `ratingKey` of the playlist. */
  playlistId: v.string()
});

/**
 * ### [Take everything out of a playlist](https://developer.plex.tv/pms/#tag/Library-Playlists/operation/playlistDeleteItems)
 *
 * **DELETE** `/playlists/{playlistId}/items`
 *
 * **Destructive.** What was in it can't be brought back. The items themselves stay. Not for smart playlists.
 */
export const clearPlaylist: Fetcher<
  typeof clearPlaylistSchema,
  Playlists
> = async ({ playlistId }, options) =>
  request(
    `server`,
    `/playlists/${toSegment(playlistId)}/items`,
    { method: `DELETE` },
    options
  );
