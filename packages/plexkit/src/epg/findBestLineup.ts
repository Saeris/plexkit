import * as v from "valibot";
import type { Fetcher } from "../requests/Fetcher.js";
import { sendForActivity } from "../requests/send.js";

export const findBestLineupSchema = v.object({
  /** The `uuid` of a `Tuner`. */
  device: v.string(),
  lineupGroup: v.string()
});

/**
 * ### [Have the server work out which lineup fits a tuner](https://developer.plex.tv/pms/#tag/EPG/operation/livetvEpgGetLineup)
 *
 * **GET** `/livetv/epg/lineup`
 *
 * Resolves with the `uuid` of an `Activity`, which `getActivities` says more about, or with `null` if the server didn't give one. A browser only shows it if the server lets it.
 */
export const findBestLineup: Fetcher<
  typeof findBestLineupSchema,
  string | null
> = async ({ device, lineupGroup }, options) =>
  sendForActivity(
    `server`,
    `/livetv/epg/lineup`,
    { params: { device, lineupGroup } },
    options
  );
