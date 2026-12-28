import * as v from "valibot";
import { pageSchema, toPageHeaders } from "./types/Page.js";
import type { MetadataItems } from "../metadata/types/MetadataItem.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";
import { filtersSchema } from "../validations/filters.js";

export const getLibraryItemsSchema = v.object({
  /** Only those that match, such as `{ "show.title": "Firefly" }`. See {@link filtersSchema}. */
  filters: v.exactOptional(filtersSchema),
  page: v.exactOptional(pageSchema)
});

/**
 * ### [List what's in all of the libraries](https://developer.plex.tv/pms/#tag/Library/operation/libraryGetAll)
 *
 * **GET** `/library/all`
 */
export const getLibraryItems: Fetcher<
  typeof getLibraryItemsSchema,
  MetadataItems
> = async ({ filters, page }, options) =>
  request(
    `server`,
    `/library/all`,
    { params: { ...filters }, headers: toPageHeaders(page) },
    options
  );
