import * as v from "valibot";
import { pageSchema, toPageHeaders } from "../library/types/Page.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";
import type { History } from "./types/HistoryItem.js";

export const getHistorySchema = v.object({
  /** Only what this account has played. */
  accountID: v.exactOptional(v.number()),
  /** Only what was played at this time or later, in seconds. */
  viewedSince: v.exactOptional(v.pipe(v.number(), v.integer())),
  /** Only what's from this library, by the `key` of its `Section`. */
  librarySectionID: v.exactOptional(v.string()),
  /** Only this item and what's in it, by its `ratingKey`. */
  metadataItemID: v.exactOptional(v.string()),
  /** Which fields to sort by, such as `viewedAt:desc`. */
  sort: v.exactOptional(v.array(v.string())),
  page: v.exactOptional(pageSchema)
});

/**
 * ### [List what was played](https://developer.plex.tv/pms/#tag/Status/operation/statusGetHistoryAll)
 *
 * **GET** `/status/sessions/history/all`
 *
 * The admin gets what everyone has played, and others only what's theirs. It can be a very long list, so ask for a `page`.
 */
export const getHistory: Fetcher<typeof getHistorySchema, History> = async (
  { viewedSince, page, ...params },
  options
) =>
  request(
    `server`,
    `/status/sessions/history/all`,
    {
      params: { ...params, "viewedAt>": viewedSince },
      headers: toPageHeaders(page)
    },
    options
  );
