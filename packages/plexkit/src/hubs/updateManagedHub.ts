import * as v from "valibot";
import type { Fetcher } from "../requests/Fetcher.js";
import { send } from "../requests/send.js";
import { toSegment } from "../utils/toSegment.js";

export const updateManagedHubSchema = v.object({
  /** The `key` of a `Section`. */
  sectionId: v.string(),
  /** Of the `ManagedHub`. */
  identifier: v.string(),
  /** Show it among the library's recommendations. */
  promotedToRecommended: v.exactOptional(v.boolean()),
  /** Show it on the admin's home screen. */
  promotedToOwnHome: v.exactOptional(v.boolean()),
  /** Show it on everyone else's home screen. */
  promotedToSharedHome: v.exactOptional(v.boolean())
});

/**
 * ### [Change who sees a row](https://developer.plex.tv/pms/#tag/Hubs/operation/hubsSectionsSectionManagePutIdentifier)
 *
 * **PUT** `/hubs/sections/{sectionId}/manage/{identifier}`
 *
 * Only for the admin of the server.
 */
export const updateManagedHub: Fetcher<typeof updateManagedHubSchema> = async (
  {
    sectionId,
    identifier,
    promotedToRecommended,
    promotedToOwnHome,
    promotedToSharedHome
  },
  options
) =>
  send(
    `server`,
    `/hubs/sections/${toSegment(sectionId)}/manage/${toSegment(identifier)}`,
    {
      method: `PUT`,
      params: { promotedToRecommended, promotedToOwnHome, promotedToSharedHome }
    },
    options
  );
