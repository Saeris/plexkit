import * as v from "valibot";
import type { PlayQueue } from "./types/PlayQueue.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";

export const movePlayQueueItemSchema = v.object({
  /** The `playQueueID` of a `PlayQueue`. */
  playQueueId: v.number(),
  /** The `playQueueItemID` of a `PlayQueueItem`. */
  playQueueItemId: v.number(),
  /** The one to put it after. It goes first if there's none. */
  after: v.exactOptional(v.number())
});

/**
 * ### [Put an item somewhere else in a play queue](https://developer.plex.tv/pms/#tag/Play-Queue/operation/playQueueQueuePutItemsMove)
 *
 * **PUT** `/playQueues/{playQueueId}/items/{playQueueItemId}/move`
 */
export const movePlayQueueItem: Fetcher<
  typeof movePlayQueueItemSchema,
  PlayQueue
> = async ({ playQueueId, playQueueItemId, after }, options) =>
  request(
    `server`,
    `/playQueues/${playQueueId}/items/${playQueueItemId}/move`,
    { method: `PUT`, params: { after } },
    options
  );
