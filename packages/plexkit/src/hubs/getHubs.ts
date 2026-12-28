import * as v from "valibot";
import type { MetadataHubs } from "./types/MetadataHub.js";
import { pageSchema, toPageHeaders } from "../library/types/Page.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";

export const getHubsSchema = v.object({
  /** How many items to get for each. */
  count: v.exactOptional(v.pipe(v.number(), v.integer())),
  /** Only those that change when something is played or added. */
  onlyTransient: v.exactOptional(v.boolean()),
  /** Only these, by their `hubIdentifier`. */
  identifier: v.exactOptional(v.array(v.string())),
  page: v.exactOptional(pageSchema)
});

/**
 * ### [List the rows of the whole server](https://developer.plex.tv/pms/#tag/Hubs/operation/hubsGetSlash)
 *
 * **GET** `/hubs`
 */
export const getHubs: Fetcher<typeof getHubsSchema, MetadataHubs> = async (
  { count, onlyTransient, identifier, page },
  options
) =>
  request(
    `server`,
    `/hubs`,
    {
      params: { count, onlyTransient, identifier },
      headers: toPageHeaders(page)
    },
    options
  );
