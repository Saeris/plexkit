import * as v from "valibot";
import type { Fetcher } from "../requests/Fetcher.js";
import { send } from "../requests/send.js";
import { LIBRARY } from "../utils/library.js";

export const rateItemSchema = v.object({
  ratingKey: v.string(),
  /** Out of 10. */
  rating: v.number(),
  /** When they did, in seconds, if that isn't now. */
  ratedAt: v.exactOptional(v.pipe(v.number(), v.integer())),
  /** Which provider it's from. It's the server's own libraries if it's not given. */
  identifier: v.exactOptional(v.string())
});

/**
 * ### [Rate something](https://developer.plex.tv/pms/#tag/Rate/operation/putRate)
 *
 * **PUT** `/:/rate`
 *
 * For whoever's asking, and not for everyone.
 */
export const rateItem: Fetcher<typeof rateItemSchema> = async (
  { ratingKey, rating, ratedAt, identifier = LIBRARY },
  options
) =>
  send(
    `server`,
    `/:/rate`,
    { method: `PUT`, params: { key: ratingKey, rating, ratedAt, identifier } },
    options
  );
