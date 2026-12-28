import * as v from "valibot";
import type { Fetcher } from "../requests/Fetcher.js";
import { send } from "../requests/send.js";
import { toSegment } from "../utils/toSegment.js";

export const emptySectionTrashSchema = v.object({
  /** The `key` of a `Section`. */
  sectionId: v.string()
});

/**
 * ### [Empty the trash of a library](https://developer.plex.tv/pms/#tag/Library/operation/librarySectionPutEmptyTrash)
 *
 * **PUT** `/library/sections/{sectionId}/emptyTrash`
 *
 * **Destructive.** Forgets every item whose files are missing, with all that people have played and rated. If a drive isn't connected right now, that's everything on it.
 *
 * Only for the admin of the server.
 */
export const emptySectionTrash: Fetcher<
  typeof emptySectionTrashSchema
> = async ({ sectionId }, options) =>
  send(
    `server`,
    `/library/sections/${toSegment(sectionId)}/emptyTrash`,
    { method: `PUT` },
    options
  );
