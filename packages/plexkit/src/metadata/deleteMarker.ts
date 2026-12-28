import * as v from "valibot";
import type { Fetcher } from "../requests/Fetcher.js";
import { send } from "../requests/send.js";
import { toSegment } from "../utils/toSegment.js";

export const deleteMarkerSchema = v.object({
  ratingKey: v.string(),
  markerId: v.number()
});

/**
 * ### [Delete a bookmark in an item](https://developer.plex.tv/pms/#tag/Library/operation/libraryMetadataDeleteMarkerMarker)
 *
 * **DELETE** `/library/metadata/{ratingKey}/marker/{markerId}`
 *
 * **Destructive.** It can't be brought back.
 *
 * Only bookmarks can be deleted, and no intros or credits.
 */
export const deleteMarker: Fetcher<typeof deleteMarkerSchema> = async (
  { ratingKey, markerId },
  options
) =>
  send(
    `server`,
    `/library/metadata/${toSegment(ratingKey)}/marker/${markerId}`,
    { method: `DELETE` },
    options
  );
