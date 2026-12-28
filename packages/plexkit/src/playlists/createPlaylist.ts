import * as v from "valibot";
import type { Playlists } from "./types/Playlist.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";
import { valuesSchema } from "../validations/values.js";

export const createPlaylistSchema = v.object({
  /** What to add, such as `server://{machineIdentifier}/com.plexapp.plugins.library/library/metadata/{ratingKey}`. See [Sources](https://developer.plex.tv/pms/#section/API-Info/Sources). */
  uri: v.exactOptional(v.string()),
  /** A play queue to make it from. */
  playQueueID: v.exactOptional(v.number()),
  /** More to send along, such as `{ title: "For the road", type: "audio", smart: false }`. That's how python-plexapi does it (seen on 2026-12-27). */
  fields: v.exactOptional(valuesSchema)
});

/**
 * ### [Make a playlist](https://developer.plex.tv/pms/#tag/Library-Playlists/operation/playlistPostSlash)
 *
 * **POST** `/playlists`
 *
 * It's empty if there's neither a `uri` nor a `playQueueID`. Plex's docs only have these two. Other apps also send a `title`, a `type` and whether it's `smart`, which `fields` is for.
 */
export const createPlaylist: Fetcher<
  typeof createPlaylistSchema,
  Playlists
> = async ({ uri, playQueueID, fields }, options) =>
  request(
    `server`,
    `/playlists`,
    { method: `POST`, params: { ...fields, uri, playQueueID } },
    options
  );
