import * as v from "valibot";
import type { LibraryDirectories } from "./types/LibraryDirectory.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";
import { toSegment } from "../utils/toSegment.js";

export const getSectionSortsSchema = v.object({
  /** The `key` of a `Section`. */
  sectionId: v.string()
});

/**
 * ### [List what a library can be sorted by](https://developer.plex.tv/pms/#tag/Library/operation/librarySectionGetSorts)
 *
 * **GET** `/library/sections/{sectionId}/sorts`
 */
export const getSectionSorts: Fetcher<
  typeof getSectionSortsSchema,
  LibraryDirectories
> = async ({ sectionId }, options) =>
  request(
    `server`,
    `/library/sections/${toSegment(sectionId)}/sorts`,
    undefined,
    options
  );
