import * as v from "valibot";
import type { MetadataHubs } from "./types/MetadataHub.js";
import { pageSchema, toPageHeaders } from "../library/types/Page.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";

export const getPopularHubsSchema = v.object({
  /** How many items to get. */
  count: v.exactOptional(v.pipe(v.number(), v.integer())),
  /** Only from these libraries, by the `key` of each `Section`. */
  contentDirectoryID: v.exactOptional(v.array(v.string())),
  page: v.exactOptional(pageSchema)
});

/**
 * ### [See what's popular on the server](https://developer.plex.tv/pms/#tag/Hubs/operation/hubsGetPopularInLibraries)
 *
 * **GET** `/hubs/popularInLibraries`
 */
export const getPopularHubs: Fetcher<
  typeof getPopularHubsSchema,
  MetadataHubs
> = async ({ count, contentDirectoryID, page }, options) =>
  request(
    `server`,
    `/hubs/popularInLibraries`,
    { params: { count, contentDirectoryID }, headers: toPageHeaders(page) },
    options
  );
