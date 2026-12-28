import * as v from "valibot";
import type { Lineups } from "./types/Lineup.js";
import { pageSchema, toPageHeaders } from "../library/types/Page.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";
import { toSegment } from "../utils/toSegment.js";

export const getRegionLineupsSchema = v.object({
  /** Its `code`. */
  country: v.string(),
  /** The `providerIdentifier` of whom the guide is from. */
  epgId: v.string(),
  /** The `key` of an `EpgRegion`. */
  region: v.string(),
  page: v.exactOptional(pageSchema)
});

/**
 * ### [List the lineups of a region](https://developer.plex.tv/pms/#tag/EPG/operation/livetvEpgGetCountriesCountryRegionsRegionLineups)
 *
 * **GET** `/livetv/epg/countries/{country}/{epgId}/regions/{region}/lineups`
 */
export const getRegionLineups: Fetcher<
  typeof getRegionLineupsSchema,
  Lineups
> = async ({ country, epgId, region, page }, options) =>
  request(
    `server`,
    `/livetv/epg/countries/${toSegment(country)}/${toSegment(epgId)}/regions/${toSegment(region)}/lineups`,
    { headers: toPageHeaders(page) },
    options
  );
