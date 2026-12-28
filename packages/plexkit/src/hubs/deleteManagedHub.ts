import * as v from "valibot";
import type { Fetcher } from "../requests/Fetcher.js";
import { send } from "../requests/send.js";
import { toSegment } from "../utils/toSegment.js";

export const deleteManagedHubSchema = v.object({
  /** The `key` of a `Section`. */
  sectionId: v.string(),
  /** Of the `ManagedHub`. */
  identifier: v.string()
});

/**
 * ### [Delete a row that someone made](https://developer.plex.tv/pms/#tag/Hubs/operation/hubsSectionsSectionManageDeleteIdentifier)
 *
 * **DELETE** `/hubs/sections/{sectionId}/manage/{identifier}`
 *
 * **Destructive.** The row is gone for everyone. The collection that it's made of stays.
 *
 * Only for the admin of the server.
 */
export const deleteManagedHub: Fetcher<typeof deleteManagedHubSchema> = async (
  { sectionId, identifier },
  options
) =>
  send(
    `server`,
    `/hubs/sections/${toSegment(sectionId)}/manage/${toSegment(identifier)}`,
    { method: `DELETE` },
    options
  );
