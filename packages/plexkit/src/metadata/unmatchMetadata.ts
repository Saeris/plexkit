import * as v from "valibot";
import type { Fetcher } from "../requests/Fetcher.js";
import { send } from "../requests/send.js";
import { toSegment } from "../utils/toSegment.js";

export const unmatchMetadataSchema = v.object({
  ratingKey: v.string()
});

/**
 * ### [Say that an item isn't what Plex takes it for](https://developer.plex.tv/pms/#tag/Library/operation/libraryMetadataPutUnmatch)
 *
 * **PUT** `/library/metadata/{ratingKey}/unmatch`
 *
 * **Destructive.** Titles, posters and the like that came from there are gone, for everyone.
 *
 * Only for the admin of the server.
 */
export const unmatchMetadata: Fetcher<typeof unmatchMetadataSchema> = async (
  { ratingKey },
  options
) =>
  send(
    `server`,
    `/library/metadata/${toSegment(ratingKey)}/unmatch`,
    { method: `PUT` },
    options
  );
