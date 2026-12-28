import * as v from "valibot";
import type { Fetcher } from "../requests/Fetcher.js";
import { open } from "../requests/request.js";
import { toSegment } from "../utils/toSegment.js";

export const openLivePlaylistSchema = v.object({
  sessionId: v.string(),
  consumerId: v.string()
});

/**
 * ### [Read the HLS playlist of a channel that's being watched](https://developer.plex.tv/pms/#tag/Live-TV/operation/livetvSessionsGetSessionConsumerIndex)
 *
 * **GET** `/livetv/sessions/{sessionId}/{consumerId}/index.m3u8`
 *
 * A player that's given the address of it would need a token in the URL. Have the player ask your app for it instead, as hls.js can with a loader of your own.
 */
export const openLivePlaylist: Fetcher<
  typeof openLivePlaylistSchema,
  Response
> = async ({ sessionId, consumerId }, options) =>
  open(
    `server`,
    `/livetv/sessions/${toSegment(sessionId)}/${toSegment(consumerId)}/index.m3u8`,
    { headers: { Accept: "*/*" } },
    options
  );
