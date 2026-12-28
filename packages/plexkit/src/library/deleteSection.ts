import * as v from "valibot";
import type { Fetcher } from "../requests/Fetcher.js";
import { send } from "../requests/send.js";
import { toSegment } from "../utils/toSegment.js";

export const deleteSectionSchema = v.object({
  /** The `key` of a `Section`. */
  sectionId: v.string(),
  /** Don't wait until it's done. */
  async: v.exactOptional(v.boolean())
});

/**
 * ### [Delete a library](https://developer.plex.tv/pms/#tag/Library/operation/libraryDeleteSection)
 *
 * **DELETE** `/library/sections/{sectionId}`
 *
 * **Destructive.** The library is gone for everyone, with all that people have played and rated in it.
 *
 * Only for the admin of the server.
 */
export const deleteSection: Fetcher<typeof deleteSectionSchema> = async (
  { sectionId, async },
  options
) =>
  send(
    `server`,
    `/library/sections/${toSegment(sectionId)}`,
    { method: `DELETE`, params: { async } },
    options
  );
