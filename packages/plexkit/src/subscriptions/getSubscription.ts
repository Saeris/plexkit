import * as v from "valibot";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";
import type { Subscriptions } from "./types/Subscription.js";
import { toSegment } from "../utils/toSegment.js";

export const getSubscriptionSchema = v.object({
  /** The `key` of a `Subscription`. */
  subscriptionId: v.string(),
  /** Also get its recordings. */
  includeGrabs: v.exactOptional(v.boolean()),
  /** Also get how much space it takes up. */
  includeStorage: v.exactOptional(v.boolean())
});

/**
 * ### [See one thing that gets recorded](https://developer.plex.tv/pms/#tag/Subscriptions/operation/mediaSubscriptionsGetSubscription)
 *
 * **GET** `/media/subscriptions/{subscriptionId}`
 */
export const getSubscription: Fetcher<
  typeof getSubscriptionSchema,
  Subscriptions
> = async ({ subscriptionId, includeGrabs, includeStorage }, options) =>
  request(
    `server`,
    `/media/subscriptions/${toSegment(subscriptionId)}`,
    { params: { includeGrabs, includeStorage } },
    options
  );
