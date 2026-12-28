import * as v from "valibot";
import type { WatchNow } from "./types/WatchNow.js";
import { pageSchema, toPageHeaders } from "../library/types/Page.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";
import { toSegment } from "../utils/toSegment.js";

export const getWatchNowSchema = v.object({
  /** What kind of guide it is, which is in the `identifier` of its `MediaProvider`. */
  identifier: v.picklist([`xmltv`, `cloud`, `custom`]),
  /** The `key` of a `Tuner`. */
  deviceId: v.string(),
  page: v.exactOptional(pageSchema)
});

/**
 * ### [List the kinds of things that are on right now](https://developer.plex.tv/pms/#tag/EPG/operation/mediaProviderEpgWatchnow)
 *
 * **GET** `/tv.plex.providers.epg.{identifier}:{deviceId}/watchnow`
 */
export const getWatchNow: Fetcher<typeof getWatchNowSchema, WatchNow> = async (
  { identifier, deviceId, page },
  options
) =>
  request(
    `server`,
    `/tv.plex.providers.epg.${identifier}:${toSegment(deviceId)}/watchnow`,
    { headers: toPageHeaders(page) },
    options
  );
