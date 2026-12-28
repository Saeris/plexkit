import * as v from "valibot";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";
import { toDeepParams } from "../utils/toDeepParams.js";
import { toSegment } from "../utils/toSegment.js";
import type { Playlists } from "./types/Playlist.js";

export const updateOptimizedVersionSchema = v.object({
  /** The `ratingKey` of the playlist. */
  playlistId: v.string(),
  /** The `id` of the `OptimizedVersion`. */
  generatorId: v.number(),
  Item: v.object({
    /** `42`, which is what Plex calls one of these. */
    type: v.exactOptional(v.number()),
    title: v.exactOptional(v.string()),
    /** What it's for, such as `Optimized for TV`. */
    target: v.exactOptional(v.string()),
    targetTagID: v.exactOptional(v.number()),
    /** Which folder to put it in. `-1` is next to the original. */
    locationID: v.exactOptional(v.number()),
    Location: v.exactOptional(
      v.object({
        /** What to convert. */
        uri: v.string()
      })
    ),
    Policy: v.exactOptional(
      v.object({
        scope: v.exactOptional(v.picklist([`all`, `count`])),
        /** How many, for `count`. */
        value: v.exactOptional(v.number()),
        /** Only what hasn't been watched. */
        unwatched: v.exactOptional(v.boolean())
      })
    )
  })
});

/**
 * ### [Change what the server converts ahead of time](https://developer.plex.tv/pms/#tag/Library-Playlists/operation/playlistPutItemsGenerator)
 *
 * **PUT** `/playlists/{playlistId}/items/{generatorId}`
 *
 * Only for the playlist of optimized versions.
 */
export const updateOptimizedVersion: Fetcher<
  typeof updateOptimizedVersionSchema,
  Playlists
> = async ({ playlistId, generatorId, Item }, options) =>
  request(
    `server`,
    `/playlists/${toSegment(playlistId)}/items/${generatorId}`,
    { method: `PUT`, params: toDeepParams(`Item`, Item) },
    options
  );
