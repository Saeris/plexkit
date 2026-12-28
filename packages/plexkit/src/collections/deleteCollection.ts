import * as v from "valibot";
import type { Fetcher } from "../requests/Fetcher.js";
import { send } from "../requests/send.js";
import { toSegment } from "../utils/toSegment.js";

export const deleteCollectionSchema = v.object({
  /** The `key` of a `Section`. */
  sectionId: v.string(),
  /** The `ratingKey` of the collection. */
  collectionId: v.string()
});

/**
 * ### [Delete a collection](https://developer.plex.tv/pms/#tag/Library/operation/librarySectionDeleteCollectionCollection)
 *
 * **DELETE** `/library/sections/{sectionId}/collection/{collectionId}`
 *
 * **Destructive.** The collection is gone for everyone. What was in it stays.
 *
 * Only for the admin of the server.
 */
export const deleteCollection: Fetcher<typeof deleteCollectionSchema> = async (
  { sectionId, collectionId },
  options
) =>
  send(
    `server`,
    `/library/sections/${toSegment(sectionId)}/collection/${toSegment(collectionId)}`,
    { method: `DELETE` },
    options
  );
