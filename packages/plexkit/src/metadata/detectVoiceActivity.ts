import * as v from "valibot";
import type { Fetcher } from "../requests/Fetcher.js";
import { send } from "../requests/send.js";
import { toSegment } from "../utils/toSegment.js";

export const detectVoiceActivitySchema = v.object({
  ratingKey: v.string(),
  /** Even if it was done before. */
  force: v.exactOptional(v.boolean()),
  /** Whether it's someone who wants it, rather than an app on its own. */
  manual: v.exactOptional(v.boolean())
});

/**
 * ### [Have the server find where people speak in an item](https://developer.plex.tv/pms/#tag/Library/operation/libraryMetadataPutVoiceActivity)
 *
 * **PUT** `/library/metadata/{ratingKey}/voiceActivity`
 *
 * Only for the admin of the server.
 *
 * For fitting the times of subtitles to it.
 */
export const detectVoiceActivity: Fetcher<
  typeof detectVoiceActivitySchema
> = async ({ ratingKey, force, manual }, options) =>
  send(
    `server`,
    `/library/metadata/${toSegment(ratingKey)}/voiceActivity`,
    { method: `PUT`, params: { force, manual } },
    options
  );
