import * as v from "valibot";
import type { Fetcher } from "../requests/Fetcher.js";
import { send } from "../requests/send.js";
import { toSegment } from "../utils/toSegment.js";

export const generatePreviewsSchema = v.object({
  ratingKey: v.string(),
  /** Even if there are some. */
  force: v.exactOptional(v.boolean())
});

/**
 * ### [Have the server make preview images of an item](https://developer.plex.tv/pms/#tag/Library/operation/libraryMetadataPutIndex)
 *
 * **PUT** `/library/metadata/{ratingKey}/index`
 *
 * Only for the admin of the server.
 *
 * These are the little pictures that show while someone skips through a video. `openPreviewImage` reads them.
 */
export const generatePreviews: Fetcher<typeof generatePreviewsSchema> = async (
  { ratingKey, force },
  options
) =>
  send(
    `server`,
    `/library/metadata/${toSegment(ratingKey)}/index`,
    { method: `PUT`, params: { force } },
    options
  );
