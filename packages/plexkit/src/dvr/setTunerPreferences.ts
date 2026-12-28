import * as v from "valibot";
import type { Fetcher } from "../requests/Fetcher.js";
import { send } from "../requests/send.js";
import { toSegment } from "../utils/toSegment.js";
import { valuesSchema } from "../validations/values.js";

export const setTunerPreferencesSchema = v.object({
  /** The `key` of a `Tuner`. */
  deviceId: v.string(),
  prefs: valuesSchema
});

/**
 * ### [Change the settings of a tuner](https://developer.plex.tv/pms/#tag/Devices/operation/mediaGrabberDevicesDevicePutPrefs)
 *
 * **PUT** `/media/grabbers/devices/{deviceId}/prefs`
 *
 * Only for the admin of the server.
 */
export const setTunerPreferences: Fetcher<
  typeof setTunerPreferencesSchema
> = async ({ deviceId, prefs }, options) =>
  send(
    `server`,
    `/media/grabbers/devices/${toSegment(deviceId)}/prefs`,
    { method: `PUT`, params: { ...prefs } },
    options
  );
