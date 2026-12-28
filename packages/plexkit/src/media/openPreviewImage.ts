import * as v from "valibot";
import type { Fetcher } from "../requests/Fetcher.js";
import { open } from "../requests/request.js";

export const openPreviewImageSchema = v.object({
  /** The `id` of a `Part`. */
  partId: v.number(),
  /** Which moment, in milliseconds. */
  offset: v.pipe(v.number(), v.integer()),
  /** Which set of images. There's only this one. */
  index: v.exactOptional(v.picklist([`sd`]))
});

/**
 * ### [Read the preview image for one moment of a file](https://developer.plex.tv/pms/#tag/Library/operation/libraryGetPartsPartIndexesIndexOffset)
 *
 * **GET** `/library/parts/{partId}/indexes/{index}/{offset}`
 */
export const openPreviewImage: Fetcher<
  typeof openPreviewImageSchema,
  Response
> = async ({ partId, offset, index = `sd` }, options) =>
  open(
    `server`,
    `/library/parts/${partId}/indexes/${index}/${offset}`,
    { headers: { Accept: "*/*" } },
    options
  );
