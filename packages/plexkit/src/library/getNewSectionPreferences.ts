import * as v from "valibot";
import type { Preferences } from "../preferences/types/Preference.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";

export const getNewSectionPreferencesSchema = v.object({
  /** Which kind of library. See `MetadataType`. */
  type: v.pipe(v.number(), v.integer()),
  /** The metadata agent that it would use. */
  agent: v.exactOptional(v.string())
});

/**
 * ### [List the settings that a new library would have](https://developer.plex.tv/pms/#tag/Library/operation/libraryGetSectionsPrefs)
 *
 * **GET** `/library/sections/prefs`
 *
 * Only for the admin of the server.
 *
 * Plex's docs describe the answer as being about the server, which is likely a mistake, so this type hasn't been confirmed.
 */
export const getNewSectionPreferences: Fetcher<
  typeof getNewSectionPreferencesSchema,
  Preferences
> = async ({ type, agent }, options) =>
  request(
    `server`,
    `/library/sections/prefs`,
    { params: { type, agent } },
    options
  );
