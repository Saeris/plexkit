import * as v from "valibot";
import type { Fetcher } from "../requests/Fetcher.js";
import { send } from "../requests/send.js";
import { toSegment } from "../utils/toSegment.js";

export const detectIntrosSchema = v.object({
  ratingKey: v.string(),
  /** Even if it was done before. */
  force: v.exactOptional(v.boolean()),
  /** How sure it has to be. */
  threshold: v.exactOptional(v.number())
});

/**
 * ### [Have the server find the intro of an item](https://developer.plex.tv/pms/#tag/Library/operation/libraryMetadataPutIntro)
 *
 * **PUT** `/library/metadata/{ratingKey}/intro`
 *
 * Only for the admin of the server.
 */
export const detectIntros: Fetcher<typeof detectIntrosSchema> = async (
  { ratingKey, force, threshold },
  options
) =>
  send(
    `server`,
    `/library/metadata/${toSegment(ratingKey)}/intro`,
    { method: `PUT`, params: { force, threshold } },
    options
  );
