import * as v from "valibot";
import type { MetadataItems } from "../metadata/types/MetadataItem.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";
import { toSegment } from "../utils/toSegment.js";

export const getTracksLikeSchema = v.object({
  /** The `key` of a `Section`. */
  sectionId: v.string(),
  /** What the server's analysis of the sound should be close to, from the `musicAnalysis` of a song. */
  values: v.array(v.number()),
  /** Which kind of item to get, which Plex says should be a song. See `MetadataType`. */
  type: v.exactOptional(v.pipe(v.number(), v.integer())),
  /** How many to get, which is 50 if it's not given. */
  limit: v.exactOptional(v.pipe(v.number(), v.integer())),
  /** How different they can be, which is 0.25 if it's not given. */
  maxDistance: v.exactOptional(v.number())
});

/**
 * ### [Find songs that sound a certain way](https://developer.plex.tv/pms/#tag/Content/operation/librarySectionGetNearest)
 *
 * **GET** `/library/sections/{sectionId}/nearest`
 *
 * To find those that sound like another song, `getNearestTracks` is easier.
 */
export const getTracksLike: Fetcher<
  typeof getTracksLikeSchema,
  MetadataItems
> = async ({ sectionId, values, type, limit, maxDistance }, options) =>
  request(
    `server`,
    `/library/sections/${toSegment(sectionId)}/nearest`,
    { params: { values, type, limit, maxDistance } },
    options
  );
