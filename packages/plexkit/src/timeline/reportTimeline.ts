import * as v from "valibot";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";
import type { TimelineAnswer } from "./types/TimelineAnswer.js";

export const reportTimelineSchema = v.object({
  ratingKey: v.exactOptional(v.string()),
  /** The `key` of the item. */
  key: v.exactOptional(v.string()),
  state: v.exactOptional(
    v.picklist([`playing`, `paused`, `buffering`, `stopped`])
  ),
  /** How far they are, in milliseconds. */
  time: v.exactOptional(v.pipe(v.number(), v.integer())),
  /** How long all of it is, in milliseconds. */
  duration: v.exactOptional(v.pipe(v.number(), v.integer())),
  /** If it's being played from a play queue. */
  playQueueItemID: v.exactOptional(v.string()),
  /** When it's `stopped`, whether something else is going to play next. */
  continuing: v.exactOptional(v.boolean()),
  /** When this was true, for something that was played offline. */
  updated: v.exactOptional(v.pipe(v.number(), v.integer())),
  /** Whether it was played offline. */
  offline: v.exactOptional(v.boolean()),
  /** In seconds, the first time only. */
  timeToFirstFrame: v.exactOptional(v.pipe(v.number(), v.integer())),
  /** How many seconds it had to wait since the last time. */
  timeStalled: v.exactOptional(v.pipe(v.number(), v.integer())),
  /** In kbps, as far as the player can tell. */
  bandwidth: v.exactOptional(v.pipe(v.number(), v.integer())),
  /** In seconds. Leave it out if there's a `bufferedSize`. */
  bufferedTime: v.exactOptional(v.pipe(v.number(), v.integer())),
  /** In kilobytes. */
  bufferedSize: v.exactOptional(v.pipe(v.number(), v.integer())),
  /** Which player it is, if an app can have more than one at a time. */
  sessionIdentifier: v.exactOptional(v.string())
});

/**
 * ### [Tell the server how far someone has come](https://developer.plex.tv/pms/#tag/Timeline/operation/timelinePostSlash)
 *
 * **POST** `/:/timeline`
 *
 * Send it whenever something starts, stops or pauses, and about every 10 seconds in between. That's how the server knows what's being played, and how it goes on where they left off. If the answer has a `terminationCode`, the server wants it to stop.
 */
export const reportTimeline: Fetcher<
  typeof reportTimelineSchema,
  TimelineAnswer
> = async (
  {
    ratingKey,
    key,
    state,
    time,
    duration,
    playQueueItemID,
    continuing,
    updated,
    offline,
    timeToFirstFrame,
    timeStalled,
    bandwidth,
    bufferedTime,
    bufferedSize,
    sessionIdentifier
  },
  options
) =>
  request(
    `server`,
    `/:/timeline`,
    {
      method: `POST`,
      params: {
        ratingKey,
        key,
        state,
        time,
        duration,
        playQueueItemID,
        continuing,
        updated,
        offline,
        timeToFirstFrame,
        timeStalled,
        bandwidth,
        bufferedTime,
        bufferedSize
      },
      headers:
        sessionIdentifier === undefined
          ? {}
          : { "X-Plex-Session-Identifier": sessionIdentifier }
    },
    options
  );
