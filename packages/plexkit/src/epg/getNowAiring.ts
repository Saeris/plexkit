import * as v from "valibot";
import { pageSchema, toPageHeaders } from "../library/types/Page.js";
import type { MetadataItems } from "../metadata/types/MetadataItem.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";
import { toSegment } from "../utils/toSegment.js";

export const getNowAiringSchema = v.object({
  /** What kind of guide it is, which is in the `identifier` of its `MediaProvider`. */
  identifier: v.picklist([`xmltv`, `cloud`, `custom`]),
  /** The `key` of a `Tuner`. */
  deviceId: v.string(),
  page: v.exactOptional(pageSchema)
});

/**
 * ### [See what's on right now](https://developer.plex.tv/pms/#tag/EPG/operation/mediaProviderEpgWatchnowAll)
 *
 * **GET** `/tv.plex.providers.epg.{identifier}:{deviceId}/watchnow/all`
 */
export const getNowAiring: Fetcher<
  typeof getNowAiringSchema,
  MetadataItems
> = async ({ identifier, deviceId, page }, options) =>
  request(
    `server`,
    `/tv.plex.providers.epg.${identifier}:${toSegment(deviceId)}/watchnow/all`,
    { headers: toPageHeaders(page) },
    options
  );
