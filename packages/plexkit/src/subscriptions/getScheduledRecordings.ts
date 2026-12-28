import * as v from "valibot";
import { pageSchema, toPageHeaders } from "../library/types/Page.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";
import type { GrabOperations } from "./types/Subscription.js";

export const getScheduledRecordingsSchema = v.object({
  page: v.exactOptional(pageSchema)
});

/**
 * ### [List what's going to be recorded](https://developer.plex.tv/pms/#tag/Subscriptions/operation/mediaSubscriptionsGetScheduled)
 *
 * **GET** `/media/subscriptions/scheduled`
 */
export const getScheduledRecordings: Fetcher<
  typeof getScheduledRecordingsSchema,
  GrabOperations
> = async ({ page }, options) =>
  request(
    `server`,
    `/media/subscriptions/scheduled`,
    { headers: toPageHeaders(page) },
    options
  );
