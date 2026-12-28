import * as v from "valibot";
import type { MetadataItems } from "./types/MetadataItem.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";
import { toSegment } from "../utils/toSegment.js";

export const getNearestTracksSchema = v.object({
  /** Of the song. */
  ratingKey: v.string(),
  limit: v.exactOptional(v.pipe(v.number(), v.integer())),
  /** How different they can be. */
  maxDistance: v.exactOptional(v.number()),
  /** Leave out the songs of this album, by its `ratingKey`. */
  excludeParentID: v.exactOptional(v.string()),
  /** Leave out the songs of this artist, by its `ratingKey`. */
  excludeGrandparentID: v.exactOptional(v.string())
});

/**
 * ### [Find songs that sound like one](https://developer.plex.tv/pms/#tag/Library/operation/libraryMetadataGetNearest)
 *
 * **GET** `/library/metadata/{ratingKey}/nearest`
 *
 * Goes by the sound itself, and only knows songs that the server has analyzed.
 */
export const getNearestTracks: Fetcher<
  typeof getNearestTracksSchema,
  MetadataItems
> = async (
  { ratingKey, limit, maxDistance, excludeParentID, excludeGrandparentID },
  options
) =>
  request(
    `server`,
    `/library/metadata/${toSegment(ratingKey)}/nearest`,
    { params: { limit, maxDistance, excludeParentID, excludeGrandparentID } },
    options
  );
