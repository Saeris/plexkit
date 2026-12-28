import * as v from "valibot";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";
import type { Subscriptions } from "./types/Subscription.js";
import { toSegment } from "../utils/toSegment.js";

export const moveSubscriptionSchema = v.object({
  /** The `key` of a `Subscription`. */
  subscriptionId: v.string(),
  /** The one to put it after. It goes first if there's none. */
  after: v.exactOptional(v.string())
});

/**
 * ### [Change what's recorded first when there are too few tuners](https://developer.plex.tv/pms/#tag/Subscriptions/operation/mediaSubscriptionsPutSubscriptionMove)
 *
 * **PUT** `/media/subscriptions/{subscriptionId}/move`
 *
 * Only for the admin of the server.
 */
export const moveSubscription: Fetcher<
  typeof moveSubscriptionSchema,
  Subscriptions
> = async ({ subscriptionId, after }, options) =>
  request(
    `server`,
    `/media/subscriptions/${toSegment(subscriptionId)}/move`,
    { method: `PUT`, params: { after } },
    options
  );
