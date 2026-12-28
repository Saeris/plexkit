import type { Fetcher } from "../requests/Fetcher.js";
import { sendForActivity } from "../requests/send.js";

/**
 * ### [Have the server go through what it should record](https://developer.plex.tv/pms/#tag/Subscriptions/operation/mediaSubscriptionsPostProcess)
 *
 * **POST** `/media/subscriptions/process`
 *
 * Resolves with the `uuid` of an `Activity`, which `getActivities` says more about, or with `null` if the server didn't give one. A browser only shows it if the server lets it.
 */
export const processSubscriptions: Fetcher<null, string | null> = async (
  options
) =>
  sendForActivity(
    `server`,
    `/media/subscriptions/process`,
    { method: `POST` },
    options
  );
