import * as v from "valibot";
import type { Fetcher } from "../requests/Fetcher.js";
import { send } from "../requests/send.js";
import { toSegment } from "../utils/toSegment.js";

export const deleteSectionIntrosSchema = v.object({
  /** The `key` of a `Section`. */
  sectionId: v.string()
});

/**
 * ### [Forget where the intros in a library are](https://developer.plex.tv/pms/#tag/Library/operation/librarySectionDeleteIntros)
 *
 * **DELETE** `/library/sections/{sectionId}/intros`
 *
 * **Destructive.** The server has to find them again.
 *
 * Only for the admin of the server.
 */
export const deleteSectionIntros: Fetcher<
  typeof deleteSectionIntrosSchema
> = async ({ sectionId }, options) =>
  send(
    `server`,
    `/library/sections/${toSegment(sectionId)}/intros`,
    { method: `DELETE` },
    options
  );
