import * as v from "valibot";
import type { Fetcher } from "../requests/Fetcher.js";
import { open } from "../requests/request.js";
import {
  playerEntries,
  toPlayerHeaders,
  transcodeEntries,
  transcodeTypeSchema
} from "./types/TranscodeOptions.js";

export const openTranscodedSubtitlesSchema = v.object({
  transcodeType: transcodeTypeSchema,
  /** The same as for `getTranscodeDecision`. */
  transcodeSessionId: v.exactOptional(v.string()),
  ...transcodeEntries,
  ...playerEntries
});

/**
 * ### [Read converted subtitles](https://developer.plex.tv/pms/#tag/Transcoder/operation/transcodeSubtitles)
 *
 * **GET** `/{transcodeType}/:/transcode/universal/subtitles`
 *
 * Resolves as soon as it begins.
 */
export const openTranscodedSubtitles: Fetcher<
  typeof openTranscodedSubtitlesSchema,
  Response
> = async (
  {
    transcodeType,
    clientProfileName,
    clientProfileExtra,
    sessionIdentifier,
    model,
    platformVersion,
    ...params
  },
  options
) =>
  open(
    `server`,
    `/${transcodeType}/:/transcode/universal/subtitles`,
    {
      params,
      headers: {
        Accept: `*/*`,
        ...toPlayerHeaders({
          clientProfileName,
          clientProfileExtra,
          sessionIdentifier,
          model,
          platformVersion
        })
      }
    },
    options
  );
