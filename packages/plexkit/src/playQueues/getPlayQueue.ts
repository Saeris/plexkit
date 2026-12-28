import * as v from "valibot";
import type { PlayQueue } from "./types/PlayQueue.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";

export const getPlayQueueSchema = v.object({
  /** The `playQueueID` of a `PlayQueue`. */
  playQueueId: v.number(),
  /** The `playQueueItemID` to get what's around of, if it isn't what's playing. */
  center: v.exactOptional(v.string()),
  /** How many items to get on either side of that. */
  window: v.exactOptional(v.pipe(v.number(), v.integer())),
  /** On unless it's turned off. */
  includeBefore: v.exactOptional(v.boolean()),
  /** On unless it's turned off. */
  includeAfter: v.exactOptional(v.boolean()),
  /** Take the queue over from another player. */
  own: v.exactOptional(v.boolean()),
  /** The `identifier` of the client to hand it to, together with `own`, if it isn't this one. */
  owner: v.exactOptional(v.string())
});

/**
 * ### [See what's going to play](https://developer.plex.tv/pms/#tag/Play-Queue/operation/playQueueQueueGetSlash)
 *
 * **GET** `/playQueues/{playQueueId}`
 *
 * Only answers whoever it belongs to and the admin, and with `404` to everyone else.
 */
export const getPlayQueue: Fetcher<
  typeof getPlayQueueSchema,
  PlayQueue
> = async (
  { playQueueId, center, window, includeBefore, includeAfter, own, owner },
  options
) =>
  request(
    `server`,
    `/playQueues/${playQueueId}`,
    { params: { center, window, includeBefore, includeAfter, own, owner } },
    options
  );
