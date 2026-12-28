import * as v from "valibot";
import type { PlayQueue } from "./types/PlayQueue.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";

export const unshufflePlayQueueSchema = v.object({
  /** The `playQueueID` of a `PlayQueue`. */
  playQueueId: v.number()
});

/**
 * ### [Put a play queue back in order](https://developer.plex.tv/pms/#tag/Play-Queue/operation/playQueueQueuePutItemsUnshuffle)
 *
 * **PUT** `/playQueues/{playQueueId}/unshuffle`
 *
 * Doesn't work once someone has added something to play next.
 */
export const unshufflePlayQueue: Fetcher<
  typeof unshufflePlayQueueSchema,
  PlayQueue
> = async ({ playQueueId }, options) =>
  request(
    `server`,
    `/playQueues/${playQueueId}/unshuffle`,
    { method: `PUT` },
    options
  );
