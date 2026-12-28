import * as v from "valibot";
import { pageSchema, toPageHeaders } from "../library/types/Page.js";
import type { MetadataItems } from "../metadata/types/MetadataItem.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";
import { toSegment } from "../utils/toSegment.js";
import { filtersSchema } from "../validations/filters.js";

export const getCollectionsSchema = v.object({
  /** The `key` of a `Section`. */
  sectionId: v.string(),
  /** Only those that match, such as `{ "show.title": "Firefly" }`. See {@link filtersSchema}. */
  filters: v.exactOptional(filtersSchema),
  page: v.exactOptional(pageSchema)
});

/**
 * ### [List the collections of a library](https://developer.plex.tv/pms/#tag/Library/operation/librarySectionGetCollections)
 *
 * **GET** `/library/sections/{sectionId}/collections`
 */
export const getCollections: Fetcher<
  typeof getCollectionsSchema,
  MetadataItems
> = async ({ sectionId, filters, page }, options) =>
  request(
    `server`,
    `/library/sections/${toSegment(sectionId)}/collections`,
    { params: { ...filters }, headers: toPageHeaders(page) },
    options
  );
