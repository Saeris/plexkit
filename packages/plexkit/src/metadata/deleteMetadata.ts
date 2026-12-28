import * as v from "valibot";
import type { Fetcher } from "../requests/Fetcher.js";
import { send } from "../requests/send.js";
import { toSegment } from "../utils/toSegment.js";

export const deleteMetadataSchema = v.object({
  ratingKey: v.string(),
  /** Also delete the versions of it that were made ahead of time for other devices. */
  proxy: v.exactOptional(v.boolean())
});

/**
 * ### [Delete an item and its files](https://developer.plex.tv/pms/#tag/Library/operation/libraryMetadataDeleteSlash)
 *
 * **DELETE** `/library/metadata/{ratingKey}`
 *
 * **Destructive.** Deletes the files from the disk. There's no way to get them back. Deleting a show or an artist deletes all that's in it.
 *
 * Only for the admin of the server.
 *
 * The server only does it if its owner has allowed for media to be deleted, which is `allowMediaDeletion` in `getServerInfo`.
 */
export const deleteMetadata: Fetcher<typeof deleteMetadataSchema> = async (
  { ratingKey, proxy },
  options
) =>
  send(
    `server`,
    `/library/metadata/${toSegment(ratingKey)}`,
    { method: `DELETE`, params: { proxy } },
    options
  );
