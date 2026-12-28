import * as v from "valibot";
import type { Fetcher } from "../requests/Fetcher.js";
import { send } from "../requests/send.js";
import { toSegment } from "../utils/toSegment.js";

export const matchMetadataSchema = v.object({
  ratingKey: v.string(),
  /** Of what `getMetadataMatches` came up with. */
  guid: v.exactOptional(v.string()),
  name: v.exactOptional(v.string()),
  year: v.exactOptional(v.pipe(v.number(), v.integer()))
});

/**
 * ### [Say what an item is](https://developer.plex.tv/pms/#tag/Library/operation/libraryMetadataPutMatch)
 *
 * **PUT** `/library/metadata/{ratingKey}/match`
 *
 * **Destructive.** Replaces what's known about it, for everyone.
 *
 * Only for the admin of the server.
 */
export const matchMetadata: Fetcher<typeof matchMetadataSchema> = async (
  { ratingKey, guid, name, year },
  options
) =>
  send(
    `server`,
    `/library/metadata/${toSegment(ratingKey)}/match`,
    { method: `PUT`, params: { guid, name, year } },
    options
  );
