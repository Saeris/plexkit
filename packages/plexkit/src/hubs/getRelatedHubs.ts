import * as v from "valibot";
import type { MetadataHubs } from "./types/MetadataHub.js";
import { pageSchema, toPageHeaders } from "../library/types/Page.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";
import { toSegment } from "../utils/toSegment.js";

export const getRelatedHubsSchema = v.object({
  ratingKey: v.string(),
  /** How many items to get for each. */
  count: v.exactOptional(v.pipe(v.number(), v.integer())),
  /** Only those that change when something is played or added. */
  onlyTransient: v.exactOptional(v.boolean()),
  page: v.exactOptional(pageSchema)
});

/**
 * ### [List rows of items that are related to one](https://developer.plex.tv/pms/#tag/Hubs/operation/hubsGetMetadataMetadataRelated)
 *
 * **GET** `/hubs/metadata/{ratingKey}/related`
 */
export const getRelatedHubs: Fetcher<
  typeof getRelatedHubsSchema,
  MetadataHubs
> = async ({ ratingKey, count, onlyTransient, page }, options) =>
  request(
    `server`,
    `/hubs/metadata/${toSegment(ratingKey)}/related`,
    { params: { count, onlyTransient }, headers: toPageHeaders(page) },
    options
  );
