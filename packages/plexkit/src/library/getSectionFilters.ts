import * as v from "valibot";
import type { LibraryDirectories } from "./types/LibraryDirectory.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";
import { toSegment } from "../utils/toSegment.js";

export const getSectionFiltersSchema = v.object({
  /** The `key` of a `Section`. */
  sectionId: v.string()
});

/**
 * ### [List what a library can be filtered by](https://developer.plex.tv/pms/#tag/Library/operation/librarySectionGetFilters)
 *
 * **GET** `/library/sections/{sectionId}/filters`
 *
 * Only for the admin of the server.
 *
 * `getSection` with `includeDetails` gets the same without being the admin.
 */
export const getSectionFilters: Fetcher<
  typeof getSectionFiltersSchema,
  LibraryDirectories
> = async ({ sectionId }, options) =>
  request(
    `server`,
    `/library/sections/${toSegment(sectionId)}/filters`,
    undefined,
    options
  );
