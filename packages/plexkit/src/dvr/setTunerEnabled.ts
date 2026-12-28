import * as v from "valibot";
import type { TunerResult } from "./types/Tuner.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";
import { toSegment } from "../utils/toSegment.js";

export const setTunerEnabledSchema = v.object({
  /** The `key` of a `Tuner`. */
  deviceId: v.string(),
  enabled: v.exactOptional(v.boolean())
});

/**
 * ### [Turn a tuner on or off](https://developer.plex.tv/pms/#tag/Devices/operation/mediaGrabberDevicesDevicePutSlash)
 *
 * **PUT** `/media/grabbers/devices/{deviceId}`
 *
 * Only for the admin of the server.
 */
export const setTunerEnabled: Fetcher<
  typeof setTunerEnabledSchema,
  TunerResult
> = async ({ deviceId, enabled }, options) =>
  request(
    `server`,
    `/media/grabbers/devices/${toSegment(deviceId)}`,
    { method: `PUT`, params: { enabled } },
    options
  );
