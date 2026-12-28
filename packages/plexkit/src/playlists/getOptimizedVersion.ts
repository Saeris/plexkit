import * as v from "valibot";
import type { OptimizedVersions } from "./types/PlaylistGenerator.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";
import { toSegment } from "../utils/toSegment.js";

export const getOptimizedVersionSchema = v.object({
  /** The `ratingKey` of the playlist. */
  playlistId: v.string(),
  /** The `id` of a `PlaylistGenerator`. */
  generatorId: v.number()
});

/**
 * ### [See what the server converts ahead of time](https://developer.plex.tv/pms/#tag/Library-Playlists/operation/playlistGetItemsGenerator)
 *
 * **GET** `/playlists/{playlistId}/items/{generatorId}`
 *
 * Only for the playlist of optimized versions, which the server keeps for itself.
 */
export const getOptimizedVersion: Fetcher<
  typeof getOptimizedVersionSchema,
  OptimizedVersions
> = async ({ playlistId, generatorId }, options) =>
  request(
    `server`,
    `/playlists/${toSegment(playlistId)}/items/${generatorId}`,
    undefined,
    options
  );
