import * as v from "valibot";
import type { Fetcher } from "../requests/Fetcher.js";
import { send } from "../requests/send.js";
import { toSegment } from "../utils/toSegment.js";

export const splitMetadataSchema = v.object({
  ratingKey: v.string()
});

/**
 * ### [Turn the versions of an item into items of their own](https://developer.plex.tv/pms/#tag/Library/operation/libraryMetadataPutSplit)
 *
 * **PUT** `/library/metadata/{ratingKey}/split`
 *
 * Only for the admin of the server.
 */
export const splitMetadata: Fetcher<typeof splitMetadataSchema> = async (
  { ratingKey },
  options
) =>
  send(
    `server`,
    `/library/metadata/${toSegment(ratingKey)}/split`,
    { method: `PUT` },
    options
  );
