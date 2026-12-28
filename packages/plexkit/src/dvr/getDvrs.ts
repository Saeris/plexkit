import type { Dvrs } from "./types/Dvr.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";

/**
 * ### [List the DVRs](https://developer.plex.tv/pms/#tag/DVRs/operation/livetvDvrGetSlash)
 *
 * **GET** `/livetv/dvrs`
 */
export const getDvrs: Fetcher<null, Dvrs> = async (options) =>
  request(`server`, `/livetv/dvrs`, undefined, options);
