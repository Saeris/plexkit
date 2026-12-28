import * as v from "valibot";
import type { Fetcher } from "../requests/Fetcher.js";
import { send } from "../requests/send.js";
import { toSegment } from "../utils/toSegment.js";

export const resetManagedHubsSchema = v.object({
  /** The `key` of a `Section`. */
  sectionId: v.string()
});

/**
 * ### [Put the rows of a library back to how they were](https://developer.plex.tv/pms/#tag/Hubs/operation/hubsSectionsSectionManageDeleteSlash)
 *
 * **DELETE** `/hubs/sections/{sectionId}/manage`
 *
 * **Destructive.** Deletes all rows that someone made for this library.
 *
 * Only for the admin of the server.
 */
export const resetManagedHubs: Fetcher<typeof resetManagedHubsSchema> = async (
  { sectionId },
  options
) =>
  send(
    `server`,
    `/hubs/sections/${toSegment(sectionId)}/manage`,
    { method: `DELETE` },
    options
  );
