import * as v from "valibot";
import type { Playlists } from "./types/Playlist.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";
import { toSegment } from "../utils/toSegment.js";

export const getPlaylistSchema = v.object({
  /** The `ratingKey` of the playlist. */
  playlistId: v.string()
});

/**
 * ### [See what a playlist is](https://developer.plex.tv/pms/#tag/Playlist/operation/playlistGetPlaylist)
 *
 * **GET** `/playlists/{playlistId}`
 *
 * It's a list with one playlist in it.
 */
export const getPlaylist: Fetcher<typeof getPlaylistSchema, Playlists> = async (
  { playlistId },
  options
) =>
  request(`server`, `/playlists/${toSegment(playlistId)}`, undefined, options);
