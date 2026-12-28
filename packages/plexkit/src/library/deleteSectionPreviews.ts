import * as v from "valibot";
import type { Fetcher } from "../requests/Fetcher.js";
import { send } from "../requests/send.js";
import { toSegment } from "../utils/toSegment.js";

export const deleteSectionPreviewsSchema = v.object({
  /** The `key` of a `Section`. */
  sectionId: v.string()
});

/**
 * ### [Delete the preview images of a library](https://developer.plex.tv/pms/#tag/Library/operation/librarySectionDeleteIndexes)
 *
 * **DELETE** `/library/sections/{sectionId}/indexes`
 *
 * **Destructive.** They take the server hours to make again.
 *
 * Only for the admin of the server.
 *
 * These are the little pictures that show while someone skips through a video.
 */
export const deleteSectionPreviews: Fetcher<
  typeof deleteSectionPreviewsSchema
> = async ({ sectionId }, options) =>
  send(
    `server`,
    `/library/sections/${toSegment(sectionId)}/indexes`,
    { method: `DELETE` },
    options
  );
