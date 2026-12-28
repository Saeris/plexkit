import * as v from "valibot";
import type { LibraryDirectories } from "./types/LibraryDirectory.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";
import { toSegment } from "../utils/toSegment.js";

export const getSectionFoldersSchema = v.object({
  /** The `key` of a `Section`. */
  sectionId: v.string()
});

/**
 * ### [List the folders in a library](https://developer.plex.tv/pms/#tag/Content/operation/librarySectionGetLocations)
 *
 * **GET** `/library/sections/{sectionId}/location`
 */
export const getSectionFolders: Fetcher<
  typeof getSectionFoldersSchema,
  LibraryDirectories
> = async ({ sectionId }, options) =>
  request(
    `server`,
    `/library/sections/${toSegment(sectionId)}/location`,
    undefined,
    options
  );
