import * as v from "valibot";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";
import type { Subscriptions } from "./types/Subscription.js";
import { toDeepParams } from "../utils/toDeepParams.js";
import { toSegment } from "../utils/toSegment.js";
import { valuesSchema } from "../validations/values.js";

export const updateSubscriptionSchema = v.object({
  /** The `key` of a `Subscription`. */
  subscriptionId: v.string(),
  /** What to change, by the `id` of each `Preference`. */
  prefs: v.exactOptional(valuesSchema)
});

/**
 * ### [Change how something gets recorded](https://developer.plex.tv/pms/#tag/Subscriptions/operation/mediaSubscriptionsPutSubscription)
 *
 * **PUT** `/media/subscriptions/{subscriptionId}`
 */
export const updateSubscription: Fetcher<
  typeof updateSubscriptionSchema,
  Subscriptions
> = async ({ subscriptionId, prefs }, options) =>
  request(
    `server`,
    `/media/subscriptions/${toSegment(subscriptionId)}`,
    { method: `PUT`, params: { ...toDeepParams(`prefs`, prefs) } },
    options
  );
