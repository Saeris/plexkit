import * as v from "valibot";
import type { Fetcher } from "../requests/Fetcher.js";
import { send } from "../requests/send.js";
import { toSegment } from "../utils/toSegment.js";

export const deletePlaylistSchema = v.object({
  /** The `ratingKey` of the playlist. */
  playlistId: v.string()
});

/**
 * ### [Delete a playlist](https://developer.plex.tv/pms/#tag/Library-Playlists/operation/playlistDeletePlaylist)
 *
 * **DELETE** `/playlists/{playlistId}`
 *
 * **Destructive.** It can't be brought back. What was in it stays.
 */
export const deletePlaylist: Fetcher<typeof deletePlaylistSchema> = async (
  { playlistId },
  options
) =>
  send(
    `server`,
    `/playlists/${toSegment(playlistId)}`,
    { method: `DELETE` },
    options
  );
