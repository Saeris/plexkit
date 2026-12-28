import * as v from "valibot";
import type { MetadataItems } from "../metadata/types/MetadataItem.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";
import { toSegment } from "../utils/toSegment.js";

export const removeFromCollectionSchema = v.object({
  /** The `ratingKey` of the collection. */
  collectionId: v.string(),
  /** The `ratingKey` of the item. */
  itemId: v.string()
});

/**
 * ### [Take an item out of a collection](https://developer.plex.tv/pms/#tag/Library-Collections/operation/libraryCollectionCollectionPutItemsItem)
 *
 * **PUT** `/library/collections/{collectionId}/items/{itemId}`
 *
 * Only for the admin of the server.
 *
 * The item itself stays. Plex's docs say to send a `PUT` for this, where python-plexapi sends a `DELETE` (seen on 2026-12-27). This hasn't been tried on a server.
 */
export const removeFromCollection: Fetcher<
  typeof removeFromCollectionSchema,
  MetadataItems
> = async ({ collectionId, itemId }, options) =>
  request(
    `server`,
    `/library/collections/${toSegment(collectionId)}/items/${toSegment(itemId)}`,
    { method: `PUT` },
    options
  );
