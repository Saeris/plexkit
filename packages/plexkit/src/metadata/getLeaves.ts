import * as v from "valibot";
import { pageSchema, toPageHeaders } from "../library/types/Page.js";
import type { MetadataItems } from "./types/MetadataItem.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";
import { toSegment } from "../utils/toSegment.js";

export const getLeavesSchema = v.object({
  ratingKey: v.string(),
  page: v.exactOptional(pageSchema)
});

/**
 * ### [List everything in an item that can be played](https://developer.plex.tv/pms/#tag/Library/operation/libraryMetadataGetAllLeaves)
 *
 * **GET** `/library/metadata/{ratingKey}/allLeaves`
 *
 * Such as all episodes of a show, or all songs of an artist.
 */
export const getLeaves: Fetcher<typeof getLeavesSchema, MetadataItems> = async (
  { ratingKey, page },
  options
) =>
  request(
    `server`,
    `/library/metadata/${toSegment(ratingKey)}/allLeaves`,
    { headers: toPageHeaders(page) },
    options
  );
