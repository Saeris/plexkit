import * as v from "valibot";
import { pageSchema, toPageHeaders } from "../library/types/Page.js";
import type { MetadataItems } from "../metadata/types/MetadataItem.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";

export const getHubItemsSchema = v.object({
  /** The `hubIdentifier` of one or more rows. */
  identifier: v.array(v.string()),
  /** How many items to get. */
  count: v.exactOptional(v.pipe(v.number(), v.integer())),
  page: v.exactOptional(pageSchema)
});

/**
 * ### [List what's in a row](https://developer.plex.tv/pms/#tag/Hubs/operation/hubsGetItems)
 *
 * **GET** `/hubs/items`
 */
export const getHubItems: Fetcher<
  typeof getHubItemsSchema,
  MetadataItems
> = async ({ identifier, count, page }, options) =>
  request(
    `server`,
    `/hubs/items`,
    { params: { identifier, count }, headers: toPageHeaders(page) },
    options
  );
