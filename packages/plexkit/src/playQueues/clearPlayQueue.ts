import * as v from "valibot";
import type { PlayQueue } from "./types/PlayQueue.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";

export const clearPlayQueueSchema = v.object({
  /** The `playQueueID` of a `PlayQueue`. */
  playQueueId: v.number()
});

/**
 * ### [Take everything out of a play queue](https://developer.plex.tv/pms/#tag/Play-Queue/operation/playQueueQueueDeleteItems)
 *
 * **DELETE** `/playQueues/{playQueueId}/items`
 */
export const clearPlayQueue: Fetcher<
  typeof clearPlayQueueSchema,
  PlayQueue
> = async ({ playQueueId }, options) =>
  request(
    `server`,
    `/playQueues/${playQueueId}/items`,
    { method: `DELETE` },
    options
  );
