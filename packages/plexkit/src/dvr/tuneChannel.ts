import * as v from "valibot";
import { pageSchema, toPageHeaders } from "../library/types/Page.js";
import type { MetadataItems } from "../metadata/types/MetadataItem.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";
import { toSegment } from "../utils/toSegment.js";

export const tuneChannelSchema = v.object({
  /** The `key` of a `Dvr`. */
  dvrId: v.string(),
  /** The `key` of a `Channel`. */
  channel: v.string(),
  page: v.exactOptional(pageSchema)
});

/**
 * ### [Watch a channel](https://developer.plex.tv/pms/#tag/DVRs/operation/livetvDvrPostChannelsChannelTune)
 *
 * **POST** `/livetv/dvrs/{dvrId}/channels/{channel}/tune`
 */
export const tuneChannel: Fetcher<
  typeof tuneChannelSchema,
  MetadataItems
> = async ({ dvrId, channel, page }, options) =>
  request(
    `server`,
    `/livetv/dvrs/${toSegment(dvrId)}/channels/${toSegment(channel)}/tune`,
    { method: `POST`, headers: toPageHeaders(page) },
    options
  );
