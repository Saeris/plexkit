import * as v from "valibot";
import type { Fetcher } from "../requests/Fetcher.js";
import { send } from "../requests/send.js";
import { toSegment } from "../utils/toSegment.js";

export const stopReloadingGuideSchema = v.object({
  /** The `key` of a `Dvr`. */
  dvrId: v.string()
});

/**
 * ### [Stop getting the TV guide of a DVR](https://developer.plex.tv/pms/#tag/DVRs/operation/livetvDvrDeleteReloadGuide)
 *
 * **DELETE** `/livetv/dvrs/{dvrId}/reloadGuide`
 *
 * Only for the admin of the server.
 */
export const stopReloadingGuide: Fetcher<
  typeof stopReloadingGuideSchema
> = async ({ dvrId }, options) =>
  send(
    `server`,
    `/livetv/dvrs/${toSegment(dvrId)}/reloadGuide`,
    { method: `DELETE` },
    options
  );
