import * as v from "valibot";
import type { MetadataItems } from "../metadata/types/MetadataItem.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";
import { toSegment } from "../utils/toSegment.js";

export const addToCollectionSchema = v.object({
  /** The `ratingKey` of the collection. */
  collectionId: v.string(),
  /** What to add, such as `server://{machineIdentifier}/com.plexapp.plugins.library/library/metadata/{ratingKey}`. See [Sources](https://developer.plex.tv/pms/#section/API-Info/Sources). */
  uri: v.string()
});

/**
 * ### [Add items to a collection](https://developer.plex.tv/pms/#tag/Library-Collections/operation/libraryCollectionCollectionPutItems)
 *
 * **PUT** `/library/collections/{collectionId}/items`
 *
 * Only for the admin of the server.
 */
export const addToCollection: Fetcher<
  typeof addToCollectionSchema,
  MetadataItems
> = async ({ collectionId, uri }, options) =>
  request(
    `server`,
    `/library/collections/${toSegment(collectionId)}/items`,
    { method: `PUT`, params: { uri } },
    options
  );
