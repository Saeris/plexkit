import * as v from "valibot";
import type { Fetcher } from "../requests/Fetcher.js";
import { send } from "../requests/send.js";
import { toSegment } from "../utils/toSegment.js";
import { valuesSchema } from "../validations/values.js";

export const updatePlaylistSchema = v.object({
  /** The `ratingKey` of the playlist. */
  playlistId: v.string(),
  /** What to change, such as its `title` or `summary`, as in `updateMetadata`. */
  fields: valuesSchema
});

/**
 * ### [Change what a playlist is called](https://developer.plex.tv/pms/#tag/Library-Playlists/operation/playlistPutPlaylist)
 *
 * **PUT** `/playlists/{playlistId}`
 */
export const updatePlaylist: Fetcher<typeof updatePlaylistSchema> = async (
  { playlistId, fields },
  options
) =>
  send(
    `server`,
    `/playlists/${toSegment(playlistId)}`,
    { method: `PUT`, params: { ...fields } },
    options
  );
