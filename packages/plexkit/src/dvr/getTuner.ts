import * as v from "valibot";
import type { Tuners } from "./types/Tuner.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";
import { toSegment } from "../utils/toSegment.js";

export const getTunerSchema = v.object({
  /** The `key` of a `Tuner`. */
  deviceId: v.string()
});

/**
 * ### [See one tuner](https://developer.plex.tv/pms/#tag/Devices/operation/mediaGrabberDevicesDeviceGetSlash)
 *
 * **GET** `/media/grabbers/devices/{deviceId}`
 *
 * Only for the admin of the server.
 */
export const getTuner: Fetcher<typeof getTunerSchema, Tuners> = async (
  { deviceId },
  options
) =>
  request(
    `server`,
    `/media/grabbers/devices/${toSegment(deviceId)}`,
    undefined,
    options
  );
