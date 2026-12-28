import * as v from "valibot";
import type { Fetcher } from "../requests/Fetcher.js";
import { open } from "../requests/request.js";

export const openPreviewIndexSchema = v.object({
  /** The `id` of a `Part`. */
  partId: v.number(),
  /** Which set of images. There's only this one. */
  index: v.exactOptional(v.picklist([`sd`])),
  /** How many milliseconds there should be from one to the next. */
  interval: v.exactOptional(v.pipe(v.number(), v.integer()))
});

/**
 * ### [Read all preview images of a file at once](https://developer.plex.tv/pms/#tag/Library/operation/libraryGetPartsPartIndexesIndex)
 *
 * **GET** `/library/parts/{partId}/indexes/{index}`
 *
 * They're in Plex's own format, which is called BIF.
 */
export const openPreviewIndex: Fetcher<
  typeof openPreviewIndexSchema,
  Response
> = async ({ partId, index = `sd`, interval }, options) =>
  open(
    `server`,
    `/library/parts/${partId}/indexes/${index}`,
    { params: { interval }, headers: { Accept: "*/*" } },
    options
  );
