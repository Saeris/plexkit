import * as v from "valibot";
import type { MetadataHubs } from "./types/MetadataHub.js";
import { pageSchema, toPageHeaders } from "../library/types/Page.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";
import { toSegment } from "../utils/toSegment.js";

export const getMetadataHubsSchema = v.object({
  ratingKey: v.string(),
  /** How many items to get for each. */
  count: v.exactOptional(v.pipe(v.number(), v.integer())),
  /** Only those that change when something is played or added. */
  onlyTransient: v.exactOptional(v.boolean()),
  page: v.exactOptional(pageSchema)
});

/**
 * ### [List rows that go with an item](https://developer.plex.tv/pms/#tag/Hubs/operation/hubsGetMetadataMetadata)
 *
 * **GET** `/hubs/metadata/{ratingKey}`
 *
 * Only for music so far.
 */
export const getMetadataHubs: Fetcher<
  typeof getMetadataHubsSchema,
  MetadataHubs
> = async ({ ratingKey, count, onlyTransient, page }, options) =>
  request(
    `server`,
    `/hubs/metadata/${toSegment(ratingKey)}`,
    { params: { count, onlyTransient }, headers: toPageHeaders(page) },
    options
  );
