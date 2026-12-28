import * as v from "valibot";
import type { Fetcher } from "../requests/Fetcher.js";
import { send } from "../requests/send.js";
import { toSegment } from "../utils/toSegment.js";

export const stopRefreshingSectionSchema = v.object({
  /** The `key` of a `Section`. */
  sectionId: v.string()
});

/**
 * ### [Stop looking for new files in a library](https://developer.plex.tv/pms/#tag/Library/operation/librarySectionDeleteRefresh)
 *
 * **DELETE** `/library/sections/{sectionId}/refresh`
 *
 * Only for the admin of the server.
 */
export const stopRefreshingSection: Fetcher<
  typeof stopRefreshingSectionSchema
> = async ({ sectionId }, options) =>
  send(
    `server`,
    `/library/sections/${toSegment(sectionId)}/refresh`,
    { method: `DELETE` },
    options
  );
