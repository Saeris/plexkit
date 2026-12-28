import * as v from "valibot";
import type { TunerResult } from "./types/Tuner.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";
import { toSegment } from "../utils/toSegment.js";

export const deleteTunerSchema = v.object({
  /** The `key` of a `Tuner`. */
  deviceId: v.string()
});

/**
 * ### [Forget a tuner](https://developer.plex.tv/pms/#tag/Devices/operation/mediaGrabberDevicesDeviceDeleteSlash)
 *
 * **DELETE** `/media/grabbers/devices/{deviceId}`
 *
 * **Destructive.** It's gone together with what its channels were matched to.
 *
 * Only for the admin of the server.
 */
export const deleteTuner: Fetcher<
  typeof deleteTunerSchema,
  TunerResult
> = async ({ deviceId }, options) =>
  request(
    `server`,
    `/media/grabbers/devices/${toSegment(deviceId)}`,
    { method: `DELETE` },
    options
  );
