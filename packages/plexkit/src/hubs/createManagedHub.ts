import * as v from "valibot";
import type { Fetcher } from "../requests/Fetcher.js";
import { send } from "../requests/send.js";
import { toSegment } from "../utils/toSegment.js";

export const createManagedHubSchema = v.object({
  /** The `key` of a `Section`. */
  sectionId: v.string(),
  /** Of the collection. */
  ratingKey: v.string(),
  /** Show it among the library's recommendations. */
  promotedToRecommended: v.exactOptional(v.boolean()),
  /** Show it on the admin's home screen. */
  promotedToOwnHome: v.exactOptional(v.boolean()),
  /** Show it on everyone else's home screen. */
  promotedToSharedHome: v.exactOptional(v.boolean())
});

/**
 * ### [Turn a collection into a row](https://developer.plex.tv/pms/#tag/Hubs/operation/hubsSectionsSectionManagePostSlash)
 *
 * **POST** `/hubs/sections/{sectionId}/manage`
 *
 * Only for the admin of the server.
 */
export const createManagedHub: Fetcher<typeof createManagedHubSchema> = async (
  {
    sectionId,
    ratingKey,
    promotedToRecommended,
    promotedToOwnHome,
    promotedToSharedHome
  },
  options
) =>
  send(
    `server`,
    `/hubs/sections/${toSegment(sectionId)}/manage`,
    {
      method: `POST`,
      params: {
        metadataItemId: ratingKey,
        promotedToRecommended,
        promotedToOwnHome,
        promotedToSharedHome
      }
    },
    options
  );
