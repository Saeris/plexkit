import * as v from "valibot";
import type { Fetcher } from "../requests/Fetcher.js";
import { send } from "../requests/send.js";
import { toSegment } from "../utils/toSegment.js";

export const analyzeLoudnessSchema = v.object({
  ratingKey: v.string(),
  /** Even if it was done before. */
  force: v.exactOptional(v.boolean()),
  /** Whether it's someone who wants it, rather than an app on its own. */
  manual: v.exactOptional(v.boolean())
});

/**
 * ### [Have the server measure how loud an item is](https://developer.plex.tv/pms/#tag/Library/operation/libraryMetadataPutAnalyzeLoudness)
 *
 * **PUT** `/library/metadata/{ratingKey}/analyzeLoudness`
 *
 * Only for the admin of the server.
 */
export const analyzeLoudness: Fetcher<typeof analyzeLoudnessSchema> = async (
  { ratingKey, force, manual },
  options
) =>
  send(
    `server`,
    `/library/metadata/${toSegment(ratingKey)}/analyzeLoudness`,
    { method: `PUT`, params: { force, manual } },
    options
  );
