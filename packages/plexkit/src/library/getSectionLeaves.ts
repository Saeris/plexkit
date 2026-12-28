import * as v from "valibot";
import { pageSchema, toPageHeaders } from "./types/Page.js";
import type { MetadataItems } from "../metadata/types/MetadataItem.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";
import { toSegment } from "../utils/toSegment.js";

export const getSectionLeavesSchema = v.object({
  /** The `key` of a `Section`. */
  sectionId: v.string(),
  page: v.exactOptional(pageSchema)
});

/**
 * ### [List everything in a library that can be played](https://developer.plex.tv/pms/#tag/Content/operation/librarySectionGetAllLeaves)
 *
 * **GET** `/library/sections/{sectionId}/allLeaves`
 *
 * Such as all episodes of all shows. That can be a very long list.
 */
export const getSectionLeaves: Fetcher<
  typeof getSectionLeavesSchema,
  MetadataItems
> = async ({ sectionId, page }, options) =>
  request(
    `server`,
    `/library/sections/${toSegment(sectionId)}/allLeaves`,
    { headers: toPageHeaders(page) },
    options
  );
