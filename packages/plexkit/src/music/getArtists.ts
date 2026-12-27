import * as v from "valibot";
import { pageSchema, toPageHeaders } from "../library/types/Page.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";
import type { Artists } from "./types/Artist.js";

/** What Plex calls an artist in a query. */
const ARTIST = 8;

export const getArtistsSchema = v.object({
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
 * ### [List artists](https://developer.plex.tv/pms/#tag/Content/operation/librarySectionGetAll)
 *
 * **GET** `/library/sections/{sectionId}/all`
 */
export const getArtists: Fetcher<typeof getArtistsSchema, Artists> = async (
  { sectionId, page, sort, filters },
  options
) =>
  request(
    `server`,
    `/library/sections/${encodeURIComponent(sectionId)}/all`,
    {
      params: { ...filters, sort, type: ARTIST },
      headers: toPageHeaders(page)
    },
    options
  );
