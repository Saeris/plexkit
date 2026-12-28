import * as v from "valibot";
import type { Fetcher } from "../requests/Fetcher.js";
import { open } from "../requests/request.js";
import { toSegment } from "../utils/toSegment.js";
import { filtersSchema } from "../validations/filters.js";
import { compositeOptionsSchema } from "./types/CompositeOptions.js";

export const openSectionImageSchema = v.object({
  /** The `key` of a `Section`. */
  sectionId: v.string(),
  /** When the library last changed, so that a new picture isn't taken for the old one. */
  updatedAt: v.number(),
  /** Only the pictures of items that match, such as `{ "show.title": "Firefly" }`. See {@link filtersSchema}. */
  filters: v.exactOptional(filtersSchema),
  composite: v.exactOptional(compositeOptionsSchema)
});

/**
 * ### [Read a picture that's put together from those in a library](https://developer.plex.tv/pms/#tag/Library/operation/librarySectionGetComposite)
 *
 * **GET** `/library/sections/{sectionId}/composite/{updatedAt}`
 *
 * Only for the admin of the server.
 */
export const openSectionImage: Fetcher<
  typeof openSectionImageSchema,
  Response
> = async ({ sectionId, updatedAt, filters, composite }, options) =>
  open(
    `server`,
    `/library/sections/${toSegment(sectionId)}/composite/${updatedAt}`,
    { params: { ...filters, ...composite }, headers: { Accept: `*/*` } },
    options
  );
