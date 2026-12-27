import * as v from "valibot";
import type { Fetcher } from "../requests/Fetcher.js";
import { open } from "../requests/request.js";

export const openStreamSchema = v.object({
  /** The `key` of a `Stream`. */
  key: v.string()
});

/**
 * ### [Read lyrics or subtitles](https://developer.plex.tv/pms/#tag/Library/operation/libraryGetStreamsStream)
 *
 * **GET** `/library/streams/{streamId}`
 */
export const openStream: Fetcher<typeof openStreamSchema, Response> = async (
  { key },
  options
) => open(`server`, key, { headers: { Accept: `*/*` } }, options);
