import * as v from "valibot";
import type { MetadataHubs } from "./types/MetadataHub.js";
import { pageSchema, toPageHeaders } from "../library/types/Page.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";

export const getContinueWatchingSchema = v.object({
  /** How many items to get. */
  count: v.exactOptional(v.pipe(v.number(), v.integer())),
  page: v.exactOptional(pageSchema)
});

/**
 * ### [See what someone was in the middle of](https://developer.plex.tv/pms/#tag/Hubs/operation/hubsGetContinueWatching)
 *
 * **GET** `/hubs/continueWatching`
 */
export const getContinueWatching: Fetcher<
  typeof getContinueWatchingSchema,
  MetadataHubs
> = async ({ count, page }, options) =>
  request(
    `server`,
    `/hubs/continueWatching`,
    { params: { count }, headers: toPageHeaders(page) },
    options
  );
