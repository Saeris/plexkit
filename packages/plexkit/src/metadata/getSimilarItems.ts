import * as v from "valibot";
import type { MetadataItems } from "./types/MetadataItem.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";
import { toSegment } from "../utils/toSegment.js";

export const getSimilarItemsSchema = v.object({
  ratingKey: v.string(),
  /** How many to get at most, which is 200 if it's not given. */
  count: v.exactOptional(v.pipe(v.number(), v.integer()))
});

/**
 * ### [List what's similar to an item](https://developer.plex.tv/pms/#tag/Library/operation/libraryMetadataGetSimilar)
 *
 * **GET** `/library/metadata/{ratingKey}/similar`
 */
export const getSimilarItems: Fetcher<
  typeof getSimilarItemsSchema,
  MetadataItems
> = async ({ ratingKey, count }, options) =>
  request(
    `server`,
    `/library/metadata/${toSegment(ratingKey)}/similar`,
    { params: { count } },
    options
  );
