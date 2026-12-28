import * as v from "valibot";
import type { PlayQueue } from "./types/PlayQueue.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";

export const resetPlayQueueSchema = v.object({
  /** The `playQueueID` of a `PlayQueue`. */
  playQueueId: v.number()
});

/**
 * ### [Go back to the beginning of a play queue](https://developer.plex.tv/pms/#tag/Play-Queue/operation/playQueuePlayQueueReset)
 *
 * **PUT** `/playQueues/{playQueueId}/reset`
 */
export const resetPlayQueue: Fetcher<
  typeof resetPlayQueueSchema,
  PlayQueue
> = async ({ playQueueId }, options) =>
  request(
    `server`,
    `/playQueues/${playQueueId}/reset`,
    { method: `PUT` },
    options
  );
