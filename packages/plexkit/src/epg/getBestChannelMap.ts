import * as v from "valibot";
import type { ChannelMappings } from "../dvr/types/Tuner.js";
import { pageSchema, toPageHeaders } from "../library/types/Page.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";

export const getBestChannelMapSchema = v.object({
  /** The `uuid` of a `Tuner`. */
  device: v.string(),
  /** The `uuid` of a `Lineup`. */
  lineup: v.string(),
  page: v.exactOptional(pageSchema)
});

/**
 * ### [Match the channels of a tuner to those of a lineup](https://developer.plex.tv/pms/#tag/EPG/operation/livetvEpgGetChannelmap)
 *
 * **GET** `/livetv/epg/channelmap`
 */
export const getBestChannelMap: Fetcher<
  typeof getBestChannelMapSchema,
  ChannelMappings
> = async ({ device, lineup, page }, options) =>
  request(
    `server`,
    `/livetv/epg/channelmap`,
    { params: { device, lineup }, headers: toPageHeaders(page) },
    options
  );
