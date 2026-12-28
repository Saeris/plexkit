import * as v from "valibot";
import type { PlayQueue } from "./types/PlayQueue.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";

export const shufflePlayQueueSchema = v.object({
  /** The `playQueueID` of a `PlayQueue`. */
  playQueueId: v.number()
});

/**
 * ### [Shuffle a play queue](https://developer.plex.tv/pms/#tag/Play-Queue/operation/playQueueQueuePutItemsShuffle)
 *
 * **PUT** `/playQueues/{playQueueId}/shuffle`
 *
 * What's playing goes on. Doesn't work once someone has added something to play next.
 */
export const shufflePlayQueue: Fetcher<
  typeof shufflePlayQueueSchema,
  PlayQueue
> = async ({ playQueueId }, options) =>
  request(
    `server`,
    `/playQueues/${playQueueId}/shuffle`,
    { method: `PUT` },
    options
  );
