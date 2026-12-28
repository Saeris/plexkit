import * as v from "valibot";
import { pageSchema, toPageHeaders } from "../library/types/Page.js";
import type { PlaylistItems } from "./types/Playlist.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";
import { toSegment } from "../utils/toSegment.js";

export const getPlaylistItemsSchema = v.object({
  /** The `ratingKey` of the playlist. */
  playlistId: v.string(),
  /** Get another kind of item than what can be played, such as the albums that songs are from. See `MetadataType`. */
  type: v.exactOptional(v.array(v.pipe(v.number(), v.integer()))),
  page: v.exactOptional(pageSchema)
});

/**
 * ### [List what's in a playlist](https://developer.plex.tv/pms/#tag/Playlist/operation/playlistGetItems)
 *
 * **GET** `/playlists/{playlistId}/items`
 */
export const getPlaylistItems: Fetcher<
  typeof getPlaylistItemsSchema,
  PlaylistItems
> = async ({ playlistId, type, page }, options) =>
  request(
    `server`,
    `/playlists/${toSegment(playlistId)}/items`,
    { params: { type }, headers: toPageHeaders(page) },
    options
  );
