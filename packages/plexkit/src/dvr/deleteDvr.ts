import * as v from "valibot";
import type { Fetcher } from "../requests/Fetcher.js";
import { send } from "../requests/send.js";
import { toSegment } from "../utils/toSegment.js";

export const deleteDvrSchema = v.object({
  /** The `key` of a `Dvr`. */
  dvrId: v.string()
});

/**
 * ### [Delete a DVR](https://developer.plex.tv/pms/#tag/DVRs/operation/livetvDvrDeleteDVR)
 *
 * **DELETE** `/livetv/dvrs/{dvrId}`
 *
 * **Destructive.** Nothing gets recorded with it any more. What was recorded stays.
 *
 * Only for the admin of the server.
 */
export const deleteDvr: Fetcher<typeof deleteDvrSchema> = async (
  { dvrId },
  options
) =>
  send(
    `server`,
    `/livetv/dvrs/${toSegment(dvrId)}`,
    { method: `DELETE` },
    options
  );
