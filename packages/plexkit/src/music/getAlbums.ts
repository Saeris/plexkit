import * as v from "valibot";
import { pageSchema, toPageHeaders } from "../library/types/Page.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";
import type { Albums } from "./types/Album.js";

/** What Plex calls an album in a query. */
const ALBUM = 9;

export const getAlbumsSchema = v.object({
  /** The `key` of a `Section` whose `type` is `artist`. */
  sectionId: v.string(),
  page: v.exactOptional(pageSchema),
  /** Which field to sort by, such as `titleSort` or `addedAt:desc`. */
  sort: v.exactOptional(v.string()),
  /** Only those that match, such as `{ "artist.id": "1234" }`. See [Media Queries](https://developer.plex.tv/pms/#section/API-Info/Media-Queries). */
  filters: v.exactOptional(
    v.record(v.string(), v.union([v.string(), v.number()]))
  )
});

/**
 * ### [List albums](https://developer.plex.tv/pms/#tag/Content/operation/librarySectionGetAll)
 *
 * **GET** `/library/sections/{sectionId}/all`
 *
 * For those of one artist, filter by `artist.id`. That's what python-plexapi does as well, because the children of an artist can leave out some of the albums.
 */
export const getAlbums: Fetcher<typeof getAlbumsSchema, Albums> = async (
  { sectionId, page, sort, filters },
  options
) =>
  request(
    `server`,
    `/library/sections/${encodeURIComponent(sectionId)}/all`,
    {
      params: { ...filters, sort, type: ALBUM },
      headers: toPageHeaders(page)
    },
    options
  );
