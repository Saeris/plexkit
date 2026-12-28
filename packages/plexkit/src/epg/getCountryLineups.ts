import * as v from "valibot";
import type { Lineups } from "./types/Lineup.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";
import { toSegment } from "../utils/toSegment.js";

export const getCountryLineupsSchema = v.object({
  /** Its `code`. */
  country: v.string(),
  /** The `providerIdentifier` of whom the guide is from. */
  epgId: v.string(),
  postalCode: v.exactOptional(v.string())
});

/**
 * ### [List the lineups at a postal code](https://developer.plex.tv/pms/#tag/EPG/operation/livetvEpgGetCountriesCountryLineups)
 *
 * **GET** `/livetv/epg/countries/{country}/{epgId}/lineups`
 *
 * For countries whose `flavor` is `1` or `2`.
 */
export const getCountryLineups: Fetcher<
  typeof getCountryLineupsSchema,
  Lineups
> = async ({ country, epgId, postalCode }, options) =>
  request(
    `server`,
    `/livetv/epg/countries/${toSegment(country)}/${toSegment(epgId)}/lineups`,
    { params: { postalCode } },
    options
  );
