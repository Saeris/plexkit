import * as v from "valibot";
import { pageSchema, toPageHeaders } from "../library/types/Page.js";
import type { MetadataItems } from "./types/MetadataItem.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";
import { toSegment } from "../utils/toSegment.js";

export const getExtrasSchema = v.object({
  ratingKey: v.string(),
  page: v.exactOptional(pageSchema)
});

/**
 * ### [List the trailers and other extras of an item](https://developer.plex.tv/pms/#tag/Library/operation/libraryMetadataGetExtras)
 *
 * **GET** `/library/metadata/{ratingKey}/extras`
 */
export const getExtras: Fetcher<typeof getExtrasSchema, MetadataItems> = async (
  { ratingKey, page },
  options
) =>
  request(
    `server`,
    `/library/metadata/${toSegment(ratingKey)}/extras`,
    { headers: toPageHeaders(page) },
    options
  );
