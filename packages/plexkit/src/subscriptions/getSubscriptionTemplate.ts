import * as v from "valibot";
import { pageSchema, toPageHeaders } from "../library/types/Page.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";
import type { SubscriptionTemplates } from "./types/Subscription.js";

export const getSubscriptionTemplateSchema = v.object({
  guid: v.exactOptional(v.string()),
  page: v.exactOptional(pageSchema)
});

/**
 * ### [See how something could be recorded](https://developer.plex.tv/pms/#tag/Subscriptions/operation/mediaSubscriptionsGetTemplate)
 *
 * **GET** `/media/subscriptions/template`
 *
 * Such as only this episode, or the whole show. `createSubscription` takes what's in there.
 */
export const getSubscriptionTemplate: Fetcher<
  typeof getSubscriptionTemplateSchema,
  SubscriptionTemplates
> = async ({ guid, page }, options) =>
  request(
    `server`,
    `/media/subscriptions/template`,
    { params: { guid }, headers: toPageHeaders(page) },
    options
  );
