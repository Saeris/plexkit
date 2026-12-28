import * as v from "valibot";
import { pageSchema, toPageHeaders } from "../library/types/Page.js";
import type { MetadataItems } from "../metadata/types/MetadataItem.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";
import { toSegment } from "../utils/toSegment.js";

export const getCollectionItemsSchema = v.object({
  /** The `ratingKey` of the collection. */
  collectionId: v.string(),
  page: v.exactOptional(pageSchema)
});

/**
 * ### [List what's in a collection](https://developer.plex.tv/pms/#tag/Content/operation/libraryCollectionCollectionGetItems)
 *
 * **GET** `/library/collections/{collectionId}/items`
 *
 * Give it a `page` if there are more than 100, as Plex doesn't answer with more than that otherwise.
 */
export const getCollectionItems: Fetcher<
  typeof getCollectionItemsSchema,
  MetadataItems
> = async ({ collectionId, page }, options) =>
  request(
    `server`,
    `/library/collections/${toSegment(collectionId)}/items`,
    { headers: toPageHeaders(page) },
    options
  );
