import * as v from "valibot";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";
import type { Subscriptions } from "./types/Subscription.js";
import { toDeepParams } from "../utils/toDeepParams.js";
import { valuesSchema } from "../validations/values.js";

export const createSubscriptionSchema = v.object({
  /** Which kind of thing it is, such as a show. See `MetadataType`. */
  type: v.exactOptional(v.pipe(v.number(), v.integer())),
  /** The `key` of the `Section` to put it in. */
  targetLibrarySectionID: v.exactOptional(v.string()),
  /** Which folder of that library to put it in. */
  targetSectionLocationID: v.exactOptional(v.number()),
  /** What to record, such as its `title` and `guid`. */
  hints: v.exactOptional(valuesSchema),
  /** How to record it, by the `id` of each `Preference` in the template. */
  prefs: v.exactOptional(valuesSchema),
  /** What else is in the template, such as the `mediaProviderID`. */
  params: v.exactOptional(valuesSchema)
});

/**
 * ### [Record something whenever it's on](https://developer.plex.tv/pms/#tag/Subscriptions/operation/mediaSubscriptionsPostSlash)
 *
 * **POST** `/media/subscriptions`
 *
 * Get a template from `getSubscriptionTemplate` first, which has most of this in it. Answers `409` if it's being recorded already.
 */
export const createSubscription: Fetcher<
  typeof createSubscriptionSchema,
  Subscriptions
> = async (
  {
    type,
    targetLibrarySectionID,
    targetSectionLocationID,
    hints,
    prefs,
    params
  },
  options
) =>
  request(
    `server`,
    `/media/subscriptions`,
    {
      method: `POST`,
      params: {
        ...toDeepParams(`hints`, hints),
        ...toDeepParams(`prefs`, prefs),
        ...toDeepParams(`params`, params),
        type,
        targetLibrarySectionID,
        targetSectionLocationID
      }
    },
    options
  );
