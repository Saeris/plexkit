import * as v from "valibot";
import type { Fetcher } from "../requests/Fetcher.js";
import { send } from "../requests/send.js";
import { toSegment } from "../utils/toSegment.js";

export const generateChapterImagesSchema = v.object({
  ratingKey: v.string(),
  /** Even if there are some. */
  force: v.exactOptional(v.boolean())
});

/**
 * ### [Have the server make pictures of the chapters of an item](https://developer.plex.tv/pms/#tag/Library/operation/libraryMetadataPutChapterThumbs)
 *
 * **PUT** `/library/metadata/{ratingKey}/chapterThumbs`
 *
 * Only for the admin of the server.
 */
export const generateChapterImages: Fetcher<
  typeof generateChapterImagesSchema
> = async ({ ratingKey, force }, options) =>
  send(
    `server`,
    `/library/metadata/${toSegment(ratingKey)}/chapterThumbs`,
    { method: `PUT`, params: { force } },
    options
  );
