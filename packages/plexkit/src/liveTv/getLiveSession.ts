import * as v from "valibot";
import type { MetadataItems } from "../metadata/types/MetadataItem.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";
import { toSegment } from "../utils/toSegment.js";

export const getLiveSessionSchema = v.object({
  sessionId: v.string()
});

/**
 * ### [See one channel that's being watched](https://developer.plex.tv/pms/#tag/Live-TV/operation/livetvSessionsGetSession)
 *
 * **GET** `/livetv/sessions/{sessionId}`
 */
export const getLiveSession: Fetcher<
  typeof getLiveSessionSchema,
  MetadataItems
> = async ({ sessionId }, options) =>
  request(
    `server`,
    `/livetv/sessions/${toSegment(sessionId)}`,
    undefined,
    options
  );
