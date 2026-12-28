import * as v from "valibot";
import type { MetadataItems } from "../metadata/types/MetadataItem.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";
import { toSegment } from "../utils/toSegment.js";

export const moveCollectionItemSchema = v.object({
  /** The `ratingKey` of the collection. */
  collectionId: v.string(),
  /** The `ratingKey` of the item. */
  itemId: v.string(),
  /** The one to put it after. It goes first if there's none. */
  after: v.exactOptional(v.string())
});

/**
 * ### [Put an item somewhere else in a collection](https://developer.plex.tv/pms/#tag/Library-Collections/operation/libraryCollectionCollectionPutItemsItemMove)
 *
 * **PUT** `/library/collections/{collectionId}/items/{itemId}/move`
 *
 * Only for the admin of the server.
 */
export const moveCollectionItem: Fetcher<
  typeof moveCollectionItemSchema,
  MetadataItems
> = async ({ collectionId, itemId, after }, options) =>
  request(
    `server`,
    `/library/collections/${toSegment(collectionId)}/items/${toSegment(itemId)}/move`,
    { method: `PUT`, params: { after } },
    options
  );
