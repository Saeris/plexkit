import * as v from "valibot";
import type { Dvrs } from "./types/Dvr.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";
import { toSegment } from "../utils/toSegment.js";

export const addDvrTunerSchema = v.object({
  /** The `key` of a `Dvr`. */
  dvrId: v.string(),
  /** The `key` of a `Tuner`. */
  deviceId: v.string()
});

/**
 * ### [Add a tuner to a DVR](https://developer.plex.tv/pms/#tag/DVRs/operation/livetvDvrPutDvrDevice)
 *
 * **PUT** `/livetv/dvrs/{dvrId}/devices/{deviceId}`
 *
 * Only for the admin of the server.
 */
export const addDvrTuner: Fetcher<typeof addDvrTunerSchema, Dvrs> = async (
  { dvrId, deviceId },
  options
) =>
  request(
    `server`,
    `/livetv/dvrs/${toSegment(dvrId)}/devices/${toSegment(deviceId)}`,
    { method: `PUT` },
    options
  );
