import * as v from "valibot";
import type { Fetcher } from "../requests/Fetcher.js";
import { send } from "../requests/send.js";
import { toSegment } from "../utils/toSegment.js";
import { valuesSchema } from "../validations/values.js";

export const updateMetadataSchema = v.object({
  /** One, or a list of them. */
  ratingKey: v.union([v.string(), v.array(v.string())]),
  /** What to change. Plex's example is `{ title: "A New Title" }`. Other apps send `title.value`, and `title.locked` to keep the server from changing it back. */
  fields: valuesSchema
});

/**
 * ### [Change what's known about an item](https://developer.plex.tv/pms/#tag/Library/operation/libraryMetadataPutSlash)
 *
 * **PUT** `/library/metadata/{ratingKey}`
 *
 * **Destructive.** Replaces what was there before, for everyone.
 *
 * Only for the admin of the server.
 */
export const updateMetadata: Fetcher<typeof updateMetadataSchema> = async (
  { ratingKey, fields },
  options
) =>
  send(
    `server`,
    `/library/metadata/${toSegment(ratingKey)}`,
    { method: `PUT`, params: { ...fields } },
    options
  );
