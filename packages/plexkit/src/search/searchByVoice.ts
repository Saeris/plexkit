import * as v from "valibot";
import type { MetadataHubs } from "../hubs/types/MetadataHub.js";
import { pageSchema, toPageHeaders } from "../library/types/Page.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";

export const searchByVoiceSchema = v.object({
  query: v.pipe(v.string(), v.nonEmpty()),
  /** Only this kind of item. See `MetadataType`. */
  type: v.exactOptional(v.pipe(v.number(), v.integer())),
  /** How many of each kind to get, which is 3 if it's not given. */
  limit: v.exactOptional(v.pipe(v.number(), v.integer())),
  page: v.exactOptional(pageSchema)
});

/**
 * ### [Search for something that was said](https://developer.plex.tv/pms/#tag/Search/operation/hubsSearchGetVoice)
 *
 * **GET** `/hubs/search/voice`
 *
 * Goes by how much a title sounds like it was written, which puts up with more than `search` does, and takes a lot longer.
 */
export const searchByVoice: Fetcher<
  typeof searchByVoiceSchema,
  MetadataHubs
> = async ({ query, type, limit, page }, options) =>
  request(
    `server`,
    `/hubs/search/voice`,
    { params: { query, type, limit }, headers: toPageHeaders(page) },
    options
  );
