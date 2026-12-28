import * as v from "valibot";
import type { Fetcher } from "../requests/Fetcher.js";
import { send } from "../requests/send.js";
import { toSegment } from "../utils/toSegment.js";

export const detectCreditsSchema = v.object({
  ratingKey: v.string(),
  /** Even if it was done before. */
  force: v.exactOptional(v.boolean()),
  /** Whether it's someone who wants it, rather than an app on its own. */
  manual: v.exactOptional(v.boolean())
});

/**
 * ### [Have the server find the credits of an item](https://developer.plex.tv/pms/#tag/Library/operation/libraryMetadataPutCredits)
 *
 * **PUT** `/library/metadata/{ratingKey}/credits`
 *
 * Only for the admin of the server.
 */
export const detectCredits: Fetcher<typeof detectCreditsSchema> = async (
  { ratingKey, force, manual },
  options
) =>
  send(
    `server`,
    `/library/metadata/${toSegment(ratingKey)}/credits`,
    { method: `PUT`, params: { force, manual } },
    options
  );
