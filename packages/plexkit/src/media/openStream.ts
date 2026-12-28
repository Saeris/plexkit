import * as v from "valibot";
import type { Fetcher } from "../requests/Fetcher.js";
import { open } from "../requests/request.js";

export const openStreamSchema = v.object({
  /** The `key` of a `Stream`. */
  key: v.string(),
  /** What to turn subtitles into, such as `srt`. */
  format: v.exactOptional(v.string()),
  /** Such as `utf-8`, for subtitles. */
  encoding: v.exactOptional(v.string()),
  /** Whether to fit the times of subtitles to when people speak. */
  autoAdjustSubtitle: v.exactOptional(v.boolean())
});

/**
 * ### [Read lyrics or subtitles](https://developer.plex.tv/pms/#tag/Library/operation/libraryGetStreamsStream)
 *
 * **GET** `/library/streams/{streamId}`
 */
export const openStream: Fetcher<typeof openStreamSchema, Response> = async (
  { key, format, encoding, autoAdjustSubtitle },
  options
) =>
  open(
    `server`,
    key,
    {
      params: { format, encoding, autoAdjustSubtitle },
      headers: { Accept: `*/*` }
    },
    options
  );
