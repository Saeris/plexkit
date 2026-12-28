import * as v from "valibot";
import type { Fetcher } from "../requests/Fetcher.js";
import { open } from "../requests/request.js";
import { toSegment } from "../utils/toSegment.js";

export const openLiveSegmentSchema = v.object({
  sessionId: v.string(),
  consumerId: v.string(),
  /** From the playlist. */
  segmentId: v.string()
});

/**
 * ### [Read a piece of a channel that's being watched](https://developer.plex.tv/pms/#tag/Live-TV/operation/livetvSessionsGetSessionConsumerSegment)
 *
 * **GET** `/livetv/sessions/{sessionId}/{consumerId}/{segmentId}`
 */
export const openLiveSegment: Fetcher<
  typeof openLiveSegmentSchema,
  Response
> = async ({ sessionId, consumerId, segmentId }, options) =>
  open(
    `server`,
    `/livetv/sessions/${toSegment(sessionId)}/${toSegment(consumerId)}/${toSegment(segmentId)}`,
    { headers: { Accept: "*/*" } },
    options
  );
