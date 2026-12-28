import * as v from "valibot";
import type { Fetcher } from "../requests/Fetcher.js";
import { open } from "../requests/request.js";
import { toSegment } from "../utils/toSegment.js";

export const openBundleFileSchema = v.object({
  ratingKey: v.string(),
  /** Which one, beginning with `metadata://` or `media://`. */
  url: v.string()
});

/**
 * ### [Read a file that came with an item](https://developer.plex.tv/pms/#tag/Library/operation/libraryMetadataGetFile)
 *
 * **GET** `/library/metadata/{ratingKey}/file`
 */
export const openBundleFile: Fetcher<
  typeof openBundleFileSchema,
  Response
> = async ({ ratingKey, url }, options) =>
  open(
    `server`,
    `/library/metadata/${toSegment(ratingKey)}/file`,
    { params: { url }, headers: { Accept: "*/*" } },
    options
  );
