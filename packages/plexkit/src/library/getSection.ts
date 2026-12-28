import * as v from "valibot";
import type { SectionDetails } from "./types/SectionDetails.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";
import { toSegment } from "../utils/toSegment.js";

export const getSectionSchema = v.object({
  /** The `key` of a `Section`. */
  sectionId: v.string(),
  /** Also get its types, filters and ways to sort. */
  includeDetails: v.exactOptional(v.boolean())
});

/**
 * ### [See what there is to browse in a library](https://developer.plex.tv/pms/#tag/Library/operation/librarySectionGetSection)
 *
 * **GET** `/library/sections/{sectionId}`
 */
export const getSection: Fetcher<
  typeof getSectionSchema,
  SectionDetails
> = async ({ sectionId, includeDetails }, options) =>
  request(
    `server`,
    `/library/sections/${toSegment(sectionId)}`,
    { params: { includeDetails } },
    options
  );
