import * as v from "valibot";
import type { PlayQueue } from "./types/PlayQueue.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";

export const removeFromPlayQueueSchema = v.object({
  /** The `playQueueID` of a `PlayQueue`. */
  playQueueId: v.number(),
  /** The `playQueueItemID` of a `PlayQueueItem`. */
  playQueueItemId: v.number()
});

/**
 * ### [Take an item out of a play queue](https://developer.plex.tv/pms/#tag/Play-Queue/operation/playQueueQueueDeleteItemsItem)
 *
 * **DELETE** `/playQueues/{playQueueId}/items/{playQueueItemId}`
 */
export const removeFromPlayQueue: Fetcher<
  typeof removeFromPlayQueueSchema,
  PlayQueue
> = async ({ playQueueId, playQueueItemId }, options) =>
  request(
    `server`,
    `/playQueues/${playQueueId}/items/${playQueueItemId}`,
    { method: `DELETE` },
    options
  );
