import * as v from "valibot";
import type { MetadataHubs } from "./types/MetadataHub.js";
import { pageSchema, toPageHeaders } from "../library/types/Page.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";
import { toSegment } from "../utils/toSegment.js";

export const getSectionHubsSchema = v.object({
  /** The `key` of a `Section`. */
  sectionId: v.string(),
  /** How many items to get for each. */
  count: v.exactOptional(v.pipe(v.number(), v.integer())),
  /** Only those that change when something is played or added. */
  onlyTransient: v.exactOptional(v.boolean()),
  page: v.exactOptional(pageSchema)
});

/**
 * ### [List the rows of a library](https://developer.plex.tv/pms/#tag/Hubs/operation/hubsGetSection)
 *
 * **GET** `/hubs/sections/{sectionId}`
 */
export const getSectionHubs: Fetcher<
  typeof getSectionHubsSchema,
  MetadataHubs
> = async ({ sectionId, count, onlyTransient, page }, options) =>
  request(
    `server`,
    `/hubs/sections/${toSegment(sectionId)}`,
    { params: { count, onlyTransient }, headers: toPageHeaders(page) },
    options
  );
