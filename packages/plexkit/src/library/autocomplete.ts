import * as v from "valibot";
import type { MetadataItems } from "../metadata/types/MetadataItem.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";
import { toSegment } from "../utils/toSegment.js";
import { filtersSchema } from "../validations/filters.js";
import { pageSchema, toPageHeaders } from "./types/Page.js";

export const autocompleteSchema = v.object({
  /** The `key` of a `Section`. */
  sectionId: v.string(),
  /** Which field to look at, such as `title` or `genre`. */
  field: v.string(),
  /** What it begins with. */
  query: v.string(),
  /** Which kind of item. See `MetadataType`. */
  type: v.exactOptional(v.pipe(v.number(), v.integer())),
  /** Only those that match, such as `{ "show.title": "Firefly" }`. See {@link filtersSchema}. */
  filters: v.exactOptional(filtersSchema),
  page: v.exactOptional(pageSchema)
});

/**
 * ### [Finish what someone is typing](https://developer.plex.tv/pms/#tag/Library/operation/librarySectionGetAutocomplete)
 *
 * **GET** `/library/sections/{sectionId}/autocomplete`
 */
export const autocomplete: Fetcher<
  typeof autocompleteSchema,
  MetadataItems
> = async ({ sectionId, field, query, type, filters, page }, options) =>
  request(
    `server`,
    `/library/sections/${toSegment(sectionId)}/autocomplete`,
    {
      params: { ...filters, type, [`${field}.query`]: query },
      headers: toPageHeaders(page)
    },
    options
  );
