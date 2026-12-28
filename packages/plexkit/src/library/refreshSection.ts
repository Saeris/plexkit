import * as v from "valibot";
import type { Fetcher } from "../requests/Fetcher.js";
import { send } from "../requests/send.js";
import { toSegment } from "../utils/toSegment.js";

export const refreshSectionSchema = v.object({
  /** The `key` of a `Section`. */
  sectionId: v.string(),
  /** Get titles, posters and the like again for everything, even for what hasn't changed. */
  force: v.exactOptional(v.boolean()),
  /** Only look in this folder on the server. */
  path: v.exactOptional(v.string())
});

/**
 * ### [Look for new files in a library](https://developer.plex.tv/pms/#tag/Library/operation/librarySectionPostRefresh)
 *
 * **POST** `/library/sections/{sectionId}/refresh`
 *
 * Only for the admin of the server.
 *
 * It goes on in the background. `getActivities` says how it's doing.
 */
export const refreshSection: Fetcher<typeof refreshSectionSchema> = async (
  { sectionId, force, path },
  options
) =>
  send(
    `server`,
    `/library/sections/${toSegment(sectionId)}/refresh`,
    { method: `POST`, params: { force, path } },
    options
  );
