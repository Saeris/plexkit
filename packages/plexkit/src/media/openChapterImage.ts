import * as v from "valibot";
import type { Fetcher } from "../requests/Fetcher.js";
import { open } from "../requests/request.js";

export const openChapterImageSchema = v.object({
  /** The `id` of the `Media`. */
  mediaId: v.number(),
  /** Which one. */
  chapter: v.pipe(v.number(), v.integer())
});

/**
 * ### [Read the picture of a chapter](https://developer.plex.tv/pms/#tag/Library/operation/libraryGetMediaMediaChapterImagesChapter)
 *
 * **GET** `/library/media/{mediaId}/chapterImages/{chapter}`
 */
export const openChapterImage: Fetcher<
  typeof openChapterImageSchema,
  Response
> = async ({ mediaId, chapter }, options) =>
  open(
    `server`,
    `/library/media/${mediaId}/chapterImages/${chapter}`,
    { headers: { Accept: "*/*" } },
    options
  );
