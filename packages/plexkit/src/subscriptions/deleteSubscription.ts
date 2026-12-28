import * as v from "valibot";
import type { Fetcher } from "../requests/Fetcher.js";
import { send } from "../requests/send.js";
import { toSegment } from "../utils/toSegment.js";

export const deleteSubscriptionSchema = v.object({
  /** The `key` of a `Subscription`. */
  subscriptionId: v.string()
});

/**
 * ### [Stop recording something](https://developer.plex.tv/pms/#tag/Subscriptions/operation/mediaSubscriptionsDeleteSubscription)
 *
 * **DELETE** `/media/subscriptions/{subscriptionId}`
 *
 * **Destructive.** It isn't recorded any more, and recordings that are under way are canceled. Those that are done stay.
 */
export const deleteSubscription: Fetcher<
  typeof deleteSubscriptionSchema
> = async ({ subscriptionId }, options) =>
  send(
    `server`,
    `/media/subscriptions/${toSegment(subscriptionId)}`,
    { method: `DELETE` },
    options
  );
