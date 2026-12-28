import * as v from "valibot";
import type { MetadataItems } from "../metadata/types/MetadataItem.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";
import { toSegment } from "../utils/toSegment.js";
import { filtersSchema } from "../validations/filters.js";

export const getCommonFieldsSchema = v.object({
  /** The `key` of a `Section`. */
  sectionId: v.string(),
  /** Which kind of item. See `MetadataType`. */
  type: v.exactOptional(v.pipe(v.number(), v.integer())),
  /** Only those that match, such as `{ "show.title": "Firefly" }`. See {@link filtersSchema}. */
  filters: v.exactOptional(filtersSchema)
});

/**
 * ### [See what items have in common](https://developer.plex.tv/pms/#tag/Library/operation/librarySectionGetCommon)
 *
 * **GET** `/library/sections/{sectionId}/common`
 *
 * It's a list with one item in it, which only has what's the same for all of them. For a form that changes many at once.
 */
export const getCommonFields: Fetcher<
  typeof getCommonFieldsSchema,
  MetadataItems
> = async ({ sectionId, type, filters }, options) =>
  request(
    `server`,
    `/library/sections/${toSegment(sectionId)}/common`,
    { params: { ...filters, type } },
    options
  );
