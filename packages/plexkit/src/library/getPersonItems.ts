import * as v from "valibot";
import { pageSchema, toPageHeaders } from "./types/Page.js";
import type { MetadataItems } from "../metadata/types/MetadataItem.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";
import { toSegment } from "../utils/toSegment.js";

export const getPersonItemsSchema = v.object({
  /** The `id` or the `tagKey` of a `MetadataTag`. */
  personId: v.union([v.string(), v.number()]),
  page: v.exactOptional(pageSchema)
});

/**
 * ### [List what someone is in](https://developer.plex.tv/pms/#tag/Library/operation/libraryGetPeoplePersonMedia)
 *
 * **GET** `/library/people/{personId}/media`
 */
export const getPersonItems: Fetcher<
  typeof getPersonItemsSchema,
  MetadataItems
> = async ({ personId, page }, options) =>
  request(
    `server`,
    `/library/people/${toSegment(personId)}/media`,
    { headers: toPageHeaders(page) },
    options
  );
