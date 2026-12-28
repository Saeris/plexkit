import * as v from "valibot";
import { pageSchema, toPageHeaders } from "./types/Page.js";
import type { MetadataItems } from "../metadata/types/MetadataItem.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";
import { toSegment } from "../utils/toSegment.js";
import { filtersSchema } from "../validations/filters.js";

export const getSectionItemsSchema = v.object({
  /** The `key` of a `Section`. */
  sectionId: v.string(),
  /** Which kind of item to get, such as episodes rather than shows. See `MetadataType`. */
  type: v.exactOptional(v.pipe(v.number(), v.integer())),
  /** Which field to sort by, such as `titleSort` or `addedAt:desc`. */
  sort: v.exactOptional(v.string()),
  /** Only those that match, such as `{ "show.title": "Firefly" }`. See {@link filtersSchema}. */
  filters: v.exactOptional(filtersSchema),
  page: v.exactOptional(pageSchema)
});

/**
 * ### [List what's in a library](https://developer.plex.tv/pms/#tag/Content/operation/librarySectionGetAll)
 *
 * **GET** `/library/sections/{sectionId}/all`
 *
 * `getTracks`, `getAlbums` and `getArtists` do the same with types for music.
 */
export const getSectionItems: Fetcher<
  typeof getSectionItemsSchema,
  MetadataItems
> = async ({ sectionId, type, sort, filters, page }, options) =>
  request(
    `server`,
    `/library/sections/${toSegment(sectionId)}/all`,
    { params: { ...filters, type, sort }, headers: toPageHeaders(page) },
    options
  );
