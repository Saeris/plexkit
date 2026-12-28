import * as v from "valibot";
import type { Dvrs } from "./types/Dvr.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";
import { toSegment } from "../utils/toSegment.js";

export const addDvrLineupSchema = v.object({
  /** The `key` of a `Dvr`. */
  dvrId: v.string(),
  /** The `uuid` of a `Lineup`. */
  lineup: v.string()
});

/**
 * ### [Add a lineup to a DVR](https://developer.plex.tv/pms/#tag/DVRs/operation/livetvDvrPutLineup)
 *
 * **PUT** `/livetv/dvrs/{dvrId}/lineups`
 *
 * Only for the admin of the server.
 */
export const addDvrLineup: Fetcher<typeof addDvrLineupSchema, Dvrs> = async (
  { dvrId, lineup },
  options
) =>
  request(
    `server`,
    `/livetv/dvrs/${toSegment(dvrId)}/lineups`,
    { method: `PUT`, params: { lineup } },
    options
  );
