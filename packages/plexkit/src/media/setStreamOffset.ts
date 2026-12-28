import * as v from "valibot";
import type { Fetcher } from "../requests/Fetcher.js";
import { send } from "../requests/send.js";

export const setStreamOffsetSchema = v.object({
  /** The `id` of a `Stream`. */
  streamId: v.number(),
  /** In milliseconds. */
  offset: v.exactOptional(v.pipe(v.number(), v.integer()))
});

/**
 * ### [Move subtitles or sound to another time](https://developer.plex.tv/pms/#tag/Library/operation/libraryPutStreamsStream)
 *
 * **PUT** `/library/streams/{streamId}`
 *
 * Not every player goes by it.
 */
export const setStreamOffset: Fetcher<typeof setStreamOffsetSchema> = async (
  { streamId, offset },
  options
) =>
  send(
    `server`,
    `/library/streams/${streamId}`,
    { method: `PUT`, params: { offset } },
    options
  );
