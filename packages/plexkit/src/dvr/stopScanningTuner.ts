import * as v from "valibot";
import type { Tuners } from "./types/Tuner.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";
import { toSegment } from "../utils/toSegment.js";

export const stopScanningTunerSchema = v.object({
  /** The `key` of a `Tuner`. */
  deviceId: v.string()
});

/**
 * ### [Have a tuner stop looking for channels](https://developer.plex.tv/pms/#tag/Devices/operation/mediaGrabberDeleteDevicesDeviceScan)
 *
 * **DELETE** `/media/grabbers/devices/{deviceId}/scan`
 */
export const stopScanningTuner: Fetcher<
  typeof stopScanningTunerSchema,
  Tuners
> = async ({ deviceId }, options) =>
  request(
    `server`,
    `/media/grabbers/devices/${toSegment(deviceId)}/scan`,
    { method: `DELETE` },
    options
  );
