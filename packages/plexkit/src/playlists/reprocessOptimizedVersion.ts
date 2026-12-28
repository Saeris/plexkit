import * as v from "valibot";
import type { Fetcher } from "../requests/Fetcher.js";
import { send } from "../requests/send.js";
import { toSegment } from "../utils/toSegment.js";

export const reprocessOptimizedVersionSchema = v.object({
  /** The `ratingKey` of the playlist. */
  playlistId: v.string(),
  /** The `id` of a `PlaylistGenerator`. */
  generatorId: v.number(),
  ratingKey: v.string(),
  action: v.picklist([`reprocess`, `disable`, `enable`])
});

/**
 * ### [Convert an item again, or don't](https://developer.plex.tv/pms/#tag/Library-Playlists/operation/playlistPutItemsGeneratorReprocess)
 *
 * **PUT** `/playlists/{playlistId}/items/{generatorId}/{ratingKey}/{action}`
 *
 * Only for the playlist of optimized versions.
 */
export const reprocessOptimizedVersion: Fetcher<
  typeof reprocessOptimizedVersionSchema
> = async ({ playlistId, generatorId, ratingKey, action }, options) =>
  send(
    `server`,
    `/playlists/${toSegment(playlistId)}/items/${generatorId}/${toSegment(ratingKey)}/${action}`,
    { method: `PUT` },
    options
  );
