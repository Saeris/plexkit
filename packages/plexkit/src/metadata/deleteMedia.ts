import * as v from "valibot";
import type { Fetcher } from "../requests/Fetcher.js";
import { send } from "../requests/send.js";
import { toSegment } from "../utils/toSegment.js";

export const deleteMediaSchema = v.object({
  ratingKey: v.string(),
  /** The `id` of the `Media`. */
  mediaId: v.number(),
  /** Also delete the versions of it that were made ahead of time for other devices. */
  proxy: v.exactOptional(v.boolean())
});

/**
 * ### [Delete one version of an item and its files](https://developer.plex.tv/pms/#tag/Library/operation/libraryMetadataDeleteMediaMediaItem)
 *
 * **DELETE** `/library/metadata/{ratingKey}/media/{mediaId}`
 *
 * **Destructive.** Deletes the files from the disk. There's no way to get them back.
 *
 * Only for the admin of the server.
 */
export const deleteMedia: Fetcher<typeof deleteMediaSchema> = async (
  { ratingKey, mediaId, proxy },
  options
) =>
  send(
    `server`,
    `/library/metadata/${toSegment(ratingKey)}/media/${mediaId}`,
    { method: `DELETE`, params: { proxy } },
    options
  );
