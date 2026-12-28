import * as v from "valibot";
import type { Dvrs } from "./types/Dvr.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";
import { toSegment } from "../utils/toSegment.js";
import { valuesSchema } from "../validations/values.js";

export const setDvrPreferencesSchema = v.object({
  /** The `key` of a `Dvr`. */
  dvrId: v.string(),
  prefs: valuesSchema
});

/**
 * ### [Change the settings of a DVR](https://developer.plex.tv/pms/#tag/DVRs/operation/livetvDvrPutPrefs)
 *
 * **PUT** `/livetv/dvrs/{dvrId}/prefs`
 *
 * Only for the admin of the server.
 */
export const setDvrPreferences: Fetcher<
  typeof setDvrPreferencesSchema,
  Dvrs
> = async ({ dvrId, prefs }, options) =>
  request(
    `server`,
    `/livetv/dvrs/${toSegment(dvrId)}/prefs`,
    { method: `PUT`, params: { ...prefs } },
    options
  );
