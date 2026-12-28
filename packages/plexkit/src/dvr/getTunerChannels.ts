import * as v from "valibot";
import type { TunerChannels } from "./types/Tuner.js";
import { pageSchema, toPageHeaders } from "../library/types/Page.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";
import { toSegment } from "../utils/toSegment.js";

export const getTunerChannelsSchema = v.object({
  /** The `key` of a `Tuner`. */
  deviceId: v.string(),
  page: v.exactOptional(pageSchema)
});

/**
 * ### [List the channels that a tuner receives](https://developer.plex.tv/pms/#tag/Devices/operation/mediaGrabberDevicesDeviceGetChannels)
 *
 * **GET** `/media/grabbers/devices/{deviceId}/channels`
 *
 * Only for the admin of the server.
 */
export const getTunerChannels: Fetcher<
  typeof getTunerChannelsSchema,
  TunerChannels
> = async ({ deviceId, page }, options) =>
  request(
    `server`,
    `/media/grabbers/devices/${toSegment(deviceId)}/channels`,
    { headers: toPageHeaders(page) },
    options
  );
