import * as v from "valibot";
import { pageSchema, toPageHeaders } from "../library/types/Page.js";
import type { MetadataItems } from "../metadata/types/MetadataItem.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";
import { toSegment } from "../utils/toSegment.js";

export const getGuideSchema = v.object({
  /** What kind of guide it is, which is in the `identifier` of its `MediaProvider`. */
  identifier: v.picklist([`xmltv`, `cloud`, `custom`]),
  /** The `key` of a `Tuner`. */
  deviceId: v.string(),
  /** The `gridKey` of a `Channel`. */
  channelGridKey: v.string(),
  /** As `2026-12-27`. */
  date: v.string(),
  page: v.exactOptional(pageSchema)
});

/**
 * ### [See what's on a channel on some day](https://developer.plex.tv/pms/#tag/EPG/operation/mediaProviderEpgGrid)
 *
 * **GET** `/tv.plex.providers.epg.{identifier}:{deviceId}/grid`
 */
export const getGuide: Fetcher<typeof getGuideSchema, MetadataItems> = async (
  { identifier, deviceId, channelGridKey, date, page },
  options
) =>
  request(
    `server`,
    `/tv.plex.providers.epg.${identifier}:${toSegment(deviceId)}/grid`,
    { params: { channelGridKey, date }, headers: toPageHeaders(page) },
    options
  );
