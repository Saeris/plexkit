import * as v from "valibot";
import type { Fetcher } from "../requests/Fetcher.js";
import { send } from "../requests/send.js";
import { toSegment } from "../utils/toSegment.js";

export const mergeMetadataSchema = v.object({
  /** The one that stays. */
  ratingKey: v.string(),
  /** The `ratingKey` of each that goes into it. */
  others: v.array(v.string())
});

/**
 * ### [Turn items into one](https://developer.plex.tv/pms/#tag/Library/operation/libraryMetadataPutMerge)
 *
 * **PUT** `/library/metadata/{ratingKey}/merge`
 *
 * Only for the admin of the server.
 *
 * The others become versions of this one. `splitMetadata` takes them apart again.
 */
export const mergeMetadata: Fetcher<typeof mergeMetadataSchema> = async (
  { ratingKey, others },
  options
) =>
  send(
    `server`,
    `/library/metadata/${toSegment(ratingKey)}/merge`,
    { method: `PUT`, params: { ids: others } },
    options
  );
