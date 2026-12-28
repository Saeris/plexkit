import * as v from "valibot";
import type { GeneratorItems } from "./types/PlaylistGenerator.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";
import { toSegment } from "../utils/toSegment.js";

export const getOptimizedVersionItemsSchema = v.object({
  /** The `ratingKey` of the playlist. */
  playlistId: v.string(),
  /** The `id` of a `PlaylistGenerator`. */
  generatorId: v.number()
});

/**
 * ### [List the items that the server converts ahead of time](https://developer.plex.tv/pms/#tag/Library-Playlists/operation/playlistGetItemsGeneratorItems)
 *
 * **GET** `/playlists/{playlistId}/items/{generatorId}/items`
 *
 * Only for the playlist of optimized versions.
 */
export const getOptimizedVersionItems: Fetcher<
  typeof getOptimizedVersionItemsSchema,
  GeneratorItems
> = async ({ playlistId, generatorId }, options) =>
  request(
    `server`,
    `/playlists/${toSegment(playlistId)}/items/${generatorId}/items`,
    undefined,
    options
  );
