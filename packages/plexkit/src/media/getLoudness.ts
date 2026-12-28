import * as v from "valibot";
import type { Fetcher } from "../requests/Fetcher.js";
import { open } from "../requests/request.js";

export const getLoudnessSchema = v.object({
  /** The `id` of a `Stream`. */
  streamId: v.number(),
  /** Get no more than this many. */
  subsample: v.exactOptional(v.pipe(v.number(), v.integer()))
});

/**
 * ### [Get how loud a stream is, as text](https://developer.plex.tv/pms/#tag/Library/operation/libraryGetStreamsStreamLoudness)
 *
 * **GET** `/library/streams/{streamId}/loudness`
 *
 * One number for each tenth of a second, in dB, on a line of its own.
 */
export const getLoudness: Fetcher<typeof getLoudnessSchema, string> = async (
  { streamId, subsample },
  options
) => {
  const response = await open(
    `server`,
    `/library/streams/${streamId}/loudness`,
    { params: { subsample }, headers: { Accept: `text/plain` } },
    options
  );
  return response.text();
};
