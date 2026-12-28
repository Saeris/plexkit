import * as v from "valibot";
import type { MetadataHubs } from "./types/MetadataHub.js";
import { pageSchema, toPageHeaders } from "../library/types/Page.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";
import { toSegment } from "../utils/toSegment.js";

export const getPostplayHubsSchema = v.object({
  ratingKey: v.string(),
  /** How many items to get for each. */
  count: v.exactOptional(v.pipe(v.number(), v.integer())),
  /** Only those that change when something is played or added. */
  onlyTransient: v.exactOptional(v.boolean()),
  page: v.exactOptional(pageSchema)
});

/**
 * ### [List rows to show once an item is over](https://developer.plex.tv/pms/#tag/Hubs/operation/hubsGetMetadataMetadataPostplay)
 *
 * **GET** `/hubs/metadata/{ratingKey}/postplay`
 */
export const getPostplayHubs: Fetcher<
  typeof getPostplayHubsSchema,
  MetadataHubs
> = async ({ ratingKey, count, onlyTransient, page }, options) =>
  request(
    `server`,
    `/hubs/metadata/${toSegment(ratingKey)}/postplay`,
    { params: { count, onlyTransient }, headers: toPageHeaders(page) },
    options
  );
