import * as v from "valibot";
import type { EpgCountries } from "./types/EpgCountry.js";
import { pageSchema, toPageHeaders } from "../library/types/Page.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";

export const getEpgCountriesSchema = v.object({
  page: v.exactOptional(pageSchema)
});

/**
 * ### [List the countries that there's a TV guide for](https://developer.plex.tv/pms/#tag/EPG/operation/livetvEpgGetCountries)
 *
 * **GET** `/livetv/epg/countries`
 */
export const getEpgCountries: Fetcher<
  typeof getEpgCountriesSchema,
  EpgCountries
> = async ({ page }, options) =>
  request(
    `server`,
    `/livetv/epg/countries`,
    { headers: toPageHeaders(page) },
    options
  );
