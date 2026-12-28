import * as v from "valibot";
import type { Tuners } from "./types/Tuner.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";
import { toDeepParams } from "../utils/toDeepParams.js";
import { toSegment } from "../utils/toSegment.js";
import { valuesSchema } from "../validations/values.js";

export const setTunerChannelsSchema = v.object({
  /** The `key` of a `Tuner`. */
  deviceId: v.string(),
  /** The channels of the tuner, each with its number in the lineup, such as `{ "46.3": 2 }`. */
  channelMapping: v.exactOptional(valuesSchema),
  /** The same with the `key` of each `Channel` in the lineup. */
  channelMappingByKey: v.exactOptional(valuesSchema),
  /** Those to use. */
  channelsEnabled: v.exactOptional(v.array(v.string()))
});

/**
 * ### [Say which channel of a tuner is which](https://developer.plex.tv/pms/#tag/Devices/operation/mediaGrabberDevicesDevicePutChannelmap)
 *
 * **PUT** `/media/grabbers/devices/{deviceId}/channelmap`
 */
export const setTunerChannels: Fetcher<
  typeof setTunerChannelsSchema,
  Tuners
> = async (
  { deviceId, channelMapping, channelMappingByKey, channelsEnabled },
  options
) =>
  request(
    `server`,
    `/media/grabbers/devices/${toSegment(deviceId)}/channelmap`,
    {
      method: `PUT`,
      params: {
        ...toDeepParams(`channelMapping`, channelMapping),
        ...toDeepParams(`channelMappingByKey`, channelMappingByKey),
        channelsEnabled
      }
    },
    options
  );
