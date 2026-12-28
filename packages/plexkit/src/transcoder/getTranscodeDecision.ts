import * as v from "valibot";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";
import type { TranscodeDecision } from "./types/TranscodeDecision.js";
import {
  playerEntries,
  toPlayerHeaders,
  transcodeEntries,
  transcodeTypeSchema
} from "./types/TranscodeOptions.js";

export const getTranscodeDecisionSchema = v.object({
  transcodeType: transcodeTypeSchema,
  /** Make one up, and use it again for `openTranscode`. */
  transcodeSessionId: v.exactOptional(v.string()),
  ...transcodeEntries,
  ...playerEntries
});

/**
 * ### [Ask how the server would send something](https://developer.plex.tv/pms/#tag/Transcoder/operation/transcodeDecision)
 *
 * **GET** `/{transcodeType}/:/transcode/universal/decision`
 *
 * Do this before `openTranscode`, with the same options.
 */
export const getTranscodeDecision: Fetcher<
  typeof getTranscodeDecisionSchema,
  TranscodeDecision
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
  request(
    `server`,
    `/${transcodeType}/:/transcode/universal/decision`,
    {
      params,
      headers: toPlayerHeaders({
        clientProfileName,
        clientProfileExtra,
        sessionIdentifier,
        model,
        platformVersion
      })
    },
    options
  );
