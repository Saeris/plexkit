import * as v from "valibot";
import type { Fetcher } from "../requests/Fetcher.js";
import { send } from "../requests/send.js";
import { toSegment } from "../utils/toSegment.js";

export const analyzeMetadataSchema = v.object({
  ratingKey: v.string(),
  /** Where in the video to take its picture from. */
  thumbOffset: v.exactOptional(v.number()),
  /** Where in the video to take its background from. */
  artOffset: v.exactOptional(v.number())
});

/**
 * ### [Have the server take a closer look at the files of an item](https://developer.plex.tv/pms/#tag/Library/operation/libraryMetadataPutAnalyze)
 *
 * **PUT** `/library/metadata/{ratingKey}/analyze`
 *
 * Only for the admin of the server.
 */
export const analyzeMetadata: Fetcher<typeof analyzeMetadataSchema> = async (
  { ratingKey, thumbOffset, artOffset },
  options
) =>
  send(
    `server`,
    `/library/metadata/${toSegment(ratingKey)}/analyze`,
    { method: `PUT`, params: { thumbOffset, artOffset } },
    options
  );
