import * as v from "valibot";
import type { Dvrs } from "./types/Dvr.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";

export const createDvrSchema = v.object({
  /** The `uuid` of a `Lineup`. */
  lineup: v.exactOptional(v.string()),
  /** The `uuid` of each `Tuner`. */
  device: v.exactOptional(v.array(v.string())),
  /** Three letters. */
  language: v.exactOptional(v.string())
});

/**
 * ### [Set up a DVR](https://developer.plex.tv/pms/#tag/DVRs/operation/livetvDvrPostSlash)
 *
 * **POST** `/livetv/dvrs`
 *
 * Only for the admin of the server.
 *
 * Takes a tuner and a lineup, from `getTuners` and `getCountryLineups`.
 */
export const createDvr: Fetcher<typeof createDvrSchema, Dvrs> = async (
  { lineup, device, language },
  options
) =>
  request(
    `server`,
    `/livetv/dvrs`,
    {
      method: `POST`,
      params: { lineup, language },
      repeated: { "device[]": device }
    },
    options
  );
