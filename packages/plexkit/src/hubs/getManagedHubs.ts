import * as v from "valibot";
import type { ManagedHubs } from "./types/ManagedHub.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";
import { toSegment } from "../utils/toSegment.js";

export const getManagedHubsSchema = v.object({
  /** The `key` of a `Section`. */
  sectionId: v.string(),
  /** Only those that matter for this item. */
  ratingKey: v.exactOptional(v.string())
});

/**
 * ### [List the rows that a library can have, and who sees them](https://developer.plex.tv/pms/#tag/Hubs/operation/hubsSectionsSectionManageGetSlash)
 *
 * **GET** `/hubs/sections/{sectionId}/manage`
 *
 * Only for the admin of the server.
 */
export const getManagedHubs: Fetcher<
  typeof getManagedHubsSchema,
  ManagedHubs
> = async ({ sectionId, ratingKey }, options) =>
  request(
    `server`,
    `/hubs/sections/${toSegment(sectionId)}/manage`,
    { params: { metadataItemId: ratingKey } },
    options
  );
