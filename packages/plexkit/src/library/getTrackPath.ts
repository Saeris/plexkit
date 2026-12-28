import * as v from "valibot";
import type { MetadataItems } from "../metadata/types/MetadataItem.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";
import { toSegment } from "../utils/toSegment.js";

export const getTrackPathSchema = v.object({
  /** The `key` of a `Section`. */
  sectionId: v.string(),
  /** The `ratingKey` of the first song. */
  startID: v.string(),
  /** The `ratingKey` of the last one. */
  endID: v.string(),
  /** How many songs there should be, which is 50 if it's not given. */
  count: v.exactOptional(v.pipe(v.number(), v.integer())),
  /** How different one can be from the next, which is 0.25 if it's not given. */
  maxDistance: v.exactOptional(v.number())
});

/**
 * ### [Find songs that lead from one to another](https://developer.plex.tv/pms/#tag/Content/operation/librarySectionGetComputePath)
 *
 * **GET** `/library/sections/{sectionId}/computePath`
 *
 * Each sounds a little more like the last one. Only for songs that the server has analyzed.
 */
export const getTrackPath: Fetcher<
  typeof getTrackPathSchema,
  MetadataItems
> = async ({ sectionId, startID, endID, count, maxDistance }, options) =>
  request(
    `server`,
    `/library/sections/${toSegment(sectionId)}/computePath`,
    { params: { startID, endID, count, maxDistance } },
    options
  );
