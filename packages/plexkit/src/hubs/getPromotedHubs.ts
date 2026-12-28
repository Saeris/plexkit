import * as v from "valibot";
import type { MetadataHubs } from "./types/MetadataHub.js";
import { pageSchema, toPageHeaders } from "../library/types/Page.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";

export const getPromotedHubsSchema = v.object({
  /** How many items to get for each. */
  count: v.exactOptional(v.pipe(v.number(), v.integer())),
  page: v.exactOptional(pageSchema)
});

/**
 * ### [List the rows for a home screen](https://developer.plex.tv/pms/#tag/Hubs/operation/hubsGetPromoted)
 *
 * **GET** `/hubs/promoted`
 */
export const getPromotedHubs: Fetcher<
  typeof getPromotedHubsSchema,
  MetadataHubs
> = async ({ count, page }, options) =>
  request(
    `server`,
    `/hubs/promoted`,
    { params: { count }, headers: toPageHeaders(page) },
    options
  );
