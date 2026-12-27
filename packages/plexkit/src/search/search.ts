import * as v from "valibot";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";
import type { Hubs } from "./types/Hub.js";

export const searchSchema = v.object({
  query: v.pipe(v.string(), v.nonEmpty()),
  /** Has results from this library go first. The others are still searched, so look at each result's `librarySectionID` to leave them out. */
  sectionId: v.exactOptional(v.string()),
  /** How many of each kind to get, which is 3 if it's not given. */
  limit: v.exactOptional(v.pipe(v.number(), v.integer(), v.minValue(1)))
});

/**
 * ### [Search a server](https://developer.plex.tv/pms/#tag/Search/operation/hubsGetSearch)
 *
 * **GET** `/hubs/search`
 *
 * The server puts up with typos and finds parts of words. Results come in rows of the same kind, with the best ones first.
 */
export const search: Fetcher<typeof searchSchema, Hubs> = async (
  { query, sectionId, limit },
  options
) =>
  request(
    `server`,
    `/hubs/search`,
    { params: { query, sectionId, limit } },
    options
  );
