import * as v from "valibot";
import type { Lineups } from "./types/Lineup.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";

export const getChannelsOfLineupsSchema = v.object({
  /** The `uuid` of each `Lineup`. */
  lineup: v.array(v.string())
});

/**
 * ### [List the channels of more than one lineup](https://developer.plex.tv/pms/#tag/EPG/operation/livetvEpgGetLineupchannels)
 *
 * **GET** `/livetv/epg/lineupchannels`
 */
export const getChannelsOfLineups: Fetcher<
  typeof getChannelsOfLineupsSchema,
  Lineups
> = async ({ lineup }, options) =>
  request(
    `server`,
    `/livetv/epg/lineupchannels`,
    { repeated: { lineup } },
    options
  );
