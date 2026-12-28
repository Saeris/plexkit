import * as v from "valibot";
import type { EpgRegions } from "./types/EpgCountry.js";
import { pageSchema, toPageHeaders } from "../library/types/Page.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";
import { toSegment } from "../utils/toSegment.js";

export const getEpgRegionsSchema = v.object({
  /** Its `code`. */
  country: v.string(),
  /** The `providerIdentifier` of whom the guide is from. */
  epgId: v.string(),
  page: v.exactOptional(pageSchema)
});

/**
 * ### [List the regions of a country](https://developer.plex.tv/pms/#tag/EPG/operation/livetvEpgGetCountriesCountryRegions)
 *
 * **GET** `/livetv/epg/countries/{country}/{epgId}/regions`
 *
 * For those whose `flavor` is `0`.
 */
export const getEpgRegions: Fetcher<
  typeof getEpgRegionsSchema,
  EpgRegions
> = async ({ country, epgId, page }, options) =>
  request(
    `server`,
    `/livetv/epg/countries/${toSegment(country)}/${toSegment(epgId)}/regions`,
    { headers: toPageHeaders(page) },
    options
  );
