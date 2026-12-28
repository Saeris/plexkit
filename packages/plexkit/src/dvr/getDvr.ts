import * as v from "valibot";
import type { Dvrs } from "./types/Dvr.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";
import { toSegment } from "../utils/toSegment.js";

export const getDvrSchema = v.object({
  /** The `key` of a `Dvr`. */
  dvrId: v.string()
});

/**
 * ### [See one DVR](https://developer.plex.tv/pms/#tag/DVRs/operation/livetvDvrGetDVR)
 *
 * **GET** `/livetv/dvrs/{dvrId}`
 */
export const getDvr: Fetcher<typeof getDvrSchema, Dvrs> = async (
  { dvrId },
  options
) => request(`server`, `/livetv/dvrs/${toSegment(dvrId)}`, undefined, options);
