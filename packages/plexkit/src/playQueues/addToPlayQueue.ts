import * as v from "valibot";
import type { PlayQueue } from "./types/PlayQueue.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";

export const addToPlayQueueSchema = v.object({
  /** The `playQueueID` of a `PlayQueue`. */
  playQueueId: v.number(),
  /** What to add, such as `server://{machineIdentifier}/com.plexapp.plugins.library/library/metadata/{ratingKey}`. See [Sources](https://developer.plex.tv/pms/#section/API-Info/Sources). */
  uri: v.exactOptional(v.string()),
  /** The `ratingKey` of a playlist to add. */
  playlistID: v.exactOptional(v.string()),
  /** Play it right after this one, rather than after what else was added. */
  next: v.exactOptional(v.boolean())
});

/**
 * ### [Add something to a play queue](https://developer.plex.tv/pms/#tag/Play-Queue/operation/playQueueQueuePutSlash)
 *
 * **PUT** `/playQueues/{playQueueId}`
 *
 * Needs either a `uri` or a `playlistID`.
 */
export const addToPlayQueue: Fetcher<
  typeof addToPlayQueueSchema,
  PlayQueue
> = async ({ playQueueId, uri, playlistID, next }, options) =>
  request(
    `server`,
    `/playQueues/${playQueueId}`,
    { method: `PUT`, params: { uri, playlistID, next } },
    options
  );
