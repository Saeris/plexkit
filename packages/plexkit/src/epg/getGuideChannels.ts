import * as v from "valibot";
import type { Channels } from "./types/Lineup.js";
import { pageSchema, toPageHeaders } from "../library/types/Page.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";
import { toSegment } from "../utils/toSegment.js";

export const getGuideChannelsSchema = v.object({
  /** What kind of guide it is, which is in the `identifier` of its `MediaProvider`. */
  identifier: v.picklist([`xmltv`, `cloud`, `custom`]),
  /** The number after the colon in the `identifier` of the guide's `MediaProvider`. */
  deviceId: v.string(),
  genre: v.exactOptional(v.string()),
  page: v.exactOptional(pageSchema)
});

/**
 * ### [List the channels in the TV guide](https://developer.plex.tv/pms/#tag/EPG/operation/mediaProviderEpgChannels)
 *
 * **GET** `/tv.plex.providers.epg.{identifier}:{deviceId}/lineups/dvr/channels`
 */
export const getGuideChannels: Fetcher<
  typeof getGuideChannelsSchema,
  Channels
> = async ({ identifier, deviceId, genre, page }, options) =>
  request(
    `server`,
    `/tv.plex.providers.epg.${identifier}:${toSegment(deviceId)}/lineups/dvr/channels`,
    { params: { genre }, headers: toPageHeaders(page) },
    options
  );
