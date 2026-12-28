import * as v from "valibot";
import type { Fetcher } from "../requests/Fetcher.js";
import { send } from "../requests/send.js";
import { transcodeTypeSchema } from "./types/TranscodeOptions.js";

export const triggerTranscodeFallbackSchema = v.object({
  transcodeType: transcodeTypeSchema,
  transcodeSessionId: v.exactOptional(v.string())
});

/**
 * ### [Have the server convert something in a simpler way](https://developer.plex.tv/pms/#tag/Transcoder/operation/transcodeFallback)
 *
 * **POST** `/{transcodeType}/:/transcode/universal/fallback`
 *
 * For when a player can't cope with what it gets. Answers `412` if there's no simpler way.
 */
export const triggerTranscodeFallback: Fetcher<
  typeof triggerTranscodeFallbackSchema
> = async ({ transcodeType, transcodeSessionId }, options) =>
  send(
    `server`,
    `/${transcodeType}/:/transcode/universal/fallback`,
    { method: `POST`, params: { transcodeSessionId } },
    options
  );
