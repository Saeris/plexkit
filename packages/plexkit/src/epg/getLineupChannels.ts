import * as v from "valibot";
import type { Channels } from "./types/Lineup.js";
import { pageSchema, toPageHeaders } from "../library/types/Page.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";

export const getLineupChannelsSchema = v.object({
  /** The `uuid` of a `Lineup`. */
  lineup: v.string(),
  page: v.exactOptional(pageSchema)
});

/**
 * ### [List the channels of a lineup](https://developer.plex.tv/pms/#tag/EPG/operation/livetvEpgGetChannels)
 *
 * **GET** `/livetv/epg/channels`
 */
export const getLineupChannels: Fetcher<
  typeof getLineupChannelsSchema,
  Channels
> = async ({ lineup, page }, options) =>
  request(
    `server`,
    `/livetv/epg/channels`,
    { params: { lineup }, headers: toPageHeaders(page) },
    options
  );
