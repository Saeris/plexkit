import * as v from "valibot";
import type { Fetcher } from "../requests/Fetcher.js";
import { open } from "../requests/request.js";
import {
  playerEntries,
  toPlayerHeaders,
  transcodeEntries,
  transcodeTypeSchema
} from "./types/TranscodeOptions.js";

export const openTranscodeSchema = v.object({
  transcodeType: transcodeTypeSchema,
  /** What the answer should be: `m3u8` for the `hls` protocol, `mpd` for `dash`, or the container of the file for `http`, such as `mkv`. */
  extension: v.pipe(v.string(), v.regex(/^\w+$/u)),
  /** The same as for `getTranscodeDecision`. */
  transcodeSessionId: v.exactOptional(v.string()),
  ...transcodeEntries,
  ...playerEntries
});

/**
 * ### [Have the server convert something, and read it](https://developer.plex.tv/pms/#tag/Transcoder/operation/transcodeStart)
 *
 * **GET** `/{transcodeType}/:/transcode/universal/start.{extension}`
 *
 * Resolves as soon as it begins. With `http` the `Response` is the file, and otherwise a playlist that says where its pieces are.
 */
export const openTranscode: Fetcher<
  typeof openTranscodeSchema,
  Response
> = async (
  {
    transcodeType,
    extension,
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
    `/${transcodeType}/:/transcode/universal/start.${encodeURIComponent(extension)}`,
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
