import * as v from "valibot";
import type { Fetcher } from "../requests/Fetcher.js";
import { send } from "../requests/send.js";
import { toSegment } from "../utils/toSegment.js";

export const analyzeSectionSchema = v.object({
  /** The `key` of a `Section`. */
  sectionId: v.string()
});

/**
 * ### [Have the server take a closer look at all files of a library](https://developer.plex.tv/pms/#tag/Library/operation/librarySectionPutAnalyze)
 *
 * **PUT** `/library/sections/{sectionId}/analyze`
 *
 * Only for the admin of the server.
 *
 * This can take the server hours.
 */
export const analyzeSection: Fetcher<typeof analyzeSectionSchema> = async (
  { sectionId },
  options
) =>
  send(
    `server`,
    `/library/sections/${toSegment(sectionId)}/analyze`,
    { method: `PUT` },
    options
  );
