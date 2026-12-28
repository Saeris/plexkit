import * as v from "valibot";
import type { Fetcher } from "../requests/Fetcher.js";
import { open } from "../requests/request.js";
import { toSegment } from "../utils/toSegment.js";

export const openTunerImageSchema = v.object({
  /** The `key` of a `Tuner`. */
  deviceId: v.string(),
  /** A new number each time the picture changes, so that it isn't taken for the old one. */
  version: v.number()
});

/**
 * ### [Read the picture of a tuner](https://developer.plex.tv/pms/#tag/Devices/operation/mediaGrabberDevicesDeviceGetThumbVersion)
 *
 * **GET** `/media/grabbers/devices/{deviceId}/thumb/{version}`
 *
 * Only for the admin of the server.
 *
 * If the picture is on the tuner itself, the server answers with a redirect, which isn't followed, so it throws.
 */
export const openTunerImage: Fetcher<
  typeof openTunerImageSchema,
  Response
> = async ({ deviceId, version }, options) =>
  open(
    `server`,
    `/media/grabbers/devices/${toSegment(deviceId)}/thumb/${version}`,
    { headers: { Accept: "*/*" } },
    options
  );
