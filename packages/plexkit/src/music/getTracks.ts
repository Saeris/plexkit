import * as v from "valibot";
import { pageSchema, toPageHeaders } from "../library/types/Page.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";
import type { Tracks } from "./types/Track.js";

/** What Plex calls a song in a query. */
const TRACK = 10;

export const getTracksSchema = v.object({
  /** The `key` of a `Section` whose `type` is `artist`. */
  sectionId: v.string(),
  page: v.exactOptional(pageSchema),
  /** Which field to sort by, such as `titleSort` or `addedAt:desc`. */
  sort: v.exactOptional(v.string()),
  /** Only those that match, such as `{ "artist.title": "Queen" }`. See [Media Queries](https://developer.plex.tv/pms/#section/API-Info/Media-Queries). */
  filters: v.exactOptional(
    v.record(v.string(), v.union([v.string(), v.number()]))
  )
});

/**
 * ### [List songs](https://developer.plex.tv/pms/#tag/Content/operation/librarySectionGetAll)
 *
 * **GET** `/library/sections/{sectionId}/all`
 */
export const getTracks: Fetcher<typeof getTracksSchema, Tracks> = async (
  { sectionId, page, sort, filters },
  options
) =>
  request(
    `server`,
    `/library/sections/${encodeURIComponent(sectionId)}/all`,
    {
      params: { ...filters, sort, type: TRACK },
      headers: toPageHeaders(page)
    },
    options
  );
