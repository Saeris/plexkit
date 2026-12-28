import * as v from "valibot";
import type { Playlists } from "./types/Playlist.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";
import { toSegment } from "../utils/toSegment.js";

export const addToPlaylistSchema = v.object({
  /** The `ratingKey` of the playlist. */
  playlistId: v.string(),
  /** What to add, such as `server://{machineIdentifier}/com.plexapp.plugins.library/library/metadata/{ratingKey}`. See [Sources](https://developer.plex.tv/pms/#section/API-Info/Sources). */
  uri: v.exactOptional(v.string()),
  /** A play queue to add the items of. */
  playQueueID: v.exactOptional(v.number())
});

/**
 * ### [Add items to a playlist](https://developer.plex.tv/pms/#tag/Library-Playlists/operation/playlistPutItems)
 *
 * **PUT** `/playlists/{playlistId}/items`
 *
 * For a smart playlist, the `uri` takes the place of what it searched for before.
 */
export const addToPlaylist: Fetcher<
  typeof addToPlaylistSchema,
  Playlists
> = async ({ playlistId, uri, playQueueID }, options) =>
  request(
    `server`,
    `/playlists/${toSegment(playlistId)}/items`,
    { method: `PUT`, params: { uri, playQueueID } },
    options
  );
