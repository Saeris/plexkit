import * as v from "valibot";
import type { Tuners } from "./types/Tuner.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";
import { toSegment } from "../utils/toSegment.js";

export const scanTunerSchema = v.object({
  /** The `key` of a `Tuner`. */
  deviceId: v.string(),
  /** Where to look, out of its `sources`. */
  source: v.exactOptional(v.string())
});

/**
 * ### [Have a tuner look for channels](https://developer.plex.tv/pms/#tag/Devices/operation/mediaGrabberDevicesDevicePostScan)
 *
 * **POST** `/media/grabbers/devices/{deviceId}/scan`
 */
export const scanTuner: Fetcher<typeof scanTunerSchema, Tuners> = async (
  { deviceId, source },
  options
) =>
  request(
    `server`,
    `/media/grabbers/devices/${toSegment(deviceId)}/scan`,
    { method: `POST`, params: { source } },
    options
  );
