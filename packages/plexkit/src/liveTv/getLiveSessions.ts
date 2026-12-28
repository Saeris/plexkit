import * as v from "valibot";
import { pageSchema, toPageHeaders } from "../library/types/Page.js";
import type { MetadataItems } from "../metadata/types/MetadataItem.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";

export const getLiveSessionsSchema = v.object({
  page: v.exactOptional(pageSchema)
});

/**
 * ### [See which channels are being watched](https://developer.plex.tv/pms/#tag/Live-TV/operation/livetvSessionsGetSlash)
 *
 * **GET** `/livetv/sessions`
 */
export const getLiveSessions: Fetcher<
  typeof getLiveSessionsSchema,
  MetadataItems
> = async ({ page }, options) =>
  request(
    `server`,
    `/livetv/sessions`,
    { headers: toPageHeaders(page) },
    options
  );
