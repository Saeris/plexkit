import * as v from "valibot";
import type { EpgLanguages } from "./types/EpgCountry.js";
import { pageSchema, toPageHeaders } from "../library/types/Page.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";

export const getEpgLanguagesSchema = v.object({
  page: v.exactOptional(pageSchema)
});

/**
 * ### [List the languages that TV guides come in](https://developer.plex.tv/pms/#tag/EPG/operation/livetvEpgGetLanguages)
 *
 * **GET** `/livetv/epg/languages`
 */
export const getEpgLanguages: Fetcher<
  typeof getEpgLanguagesSchema,
  EpgLanguages
> = async ({ page }, options) =>
  request(
    `server`,
    `/livetv/epg/languages`,
    { headers: toPageHeaders(page) },
    options
  );
