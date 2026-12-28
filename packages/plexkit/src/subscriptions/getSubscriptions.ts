import * as v from "valibot";
import { pageSchema, toPageHeaders } from "../library/types/Page.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";
import type { Subscriptions } from "./types/Subscription.js";

export const getSubscriptionsSchema = v.object({
  /** Also get the recordings of each. */
  includeGrabs: v.exactOptional(v.boolean()),
  /** Also get how much space each takes up. */
  includeStorage: v.exactOptional(v.boolean()),
  page: v.exactOptional(pageSchema)
});

/**
 * ### [List what gets recorded](https://developer.plex.tv/pms/#tag/Subscriptions/operation/mediaSubscriptionsGetSlash)
 *
 * **GET** `/media/subscriptions`
 */
export const getSubscriptions: Fetcher<
  typeof getSubscriptionsSchema,
  Subscriptions
> = async ({ includeGrabs, includeStorage, page }, options) =>
  request(
    `server`,
    `/media/subscriptions`,
    { params: { includeGrabs, includeStorage }, headers: toPageHeaders(page) },
    options
  );
