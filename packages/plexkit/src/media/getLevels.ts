import * as v from "valibot";
import type { Levels } from "./types/Levels.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";

export const getLevelsSchema = v.object({
  /** The `id` of a `Stream`. */
  streamId: v.number(),
  /** Get no more than this many. */
  subsample: v.exactOptional(v.pipe(v.number(), v.integer()))
});

/**
 * ### [Get how loud a stream is](https://developer.plex.tv/pms/#tag/Library/operation/libraryGetStreamsStreamLevels)
 *
 * **GET** `/library/streams/{streamId}/levels`
 *
 * One entry for each tenth of a second.
 */
export const getLevels: Fetcher<typeof getLevelsSchema, Levels> = async (
  { streamId, subsample },
  options
) =>
  request(
    `server`,
    `/library/streams/${streamId}/levels`,
    { params: { subsample } },
    options
  );
