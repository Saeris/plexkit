import * as v from "valibot";
import type { MetadataHubs } from "../hubs/types/MetadataHub.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";
import { toSegment } from "../utils/toSegment.js";

export const getRelatedItemsSchema = v.object({
  ratingKey: v.string()
});

/**
 * ### [List what's related to an item](https://developer.plex.tv/pms/#tag/Library/operation/libraryMetadataGetRelated)
 *
 * **GET** `/library/metadata/{ratingKey}/related`
 */
export const getRelatedItems: Fetcher<
  typeof getRelatedItemsSchema,
  MetadataHubs
> = async ({ ratingKey }, options) =>
  request(
    `server`,
    `/library/metadata/${toSegment(ratingKey)}/related`,
    undefined,
    options
  );
