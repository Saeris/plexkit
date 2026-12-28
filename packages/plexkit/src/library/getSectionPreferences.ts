import * as v from "valibot";
import type { Preferences } from "../preferences/types/Preference.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";
import { toSegment } from "../utils/toSegment.js";

export const getSectionPreferencesSchema = v.object({
  /** The `key` of a `Section`. */
  sectionId: v.string(),
  /** Another metadata agent than its own, to see which settings it would have with that. */
  agent: v.exactOptional(v.string())
});

/**
 * ### [List the settings of a library](https://developer.plex.tv/pms/#tag/Library/operation/librarySectionGetPrefs)
 *
 * **GET** `/library/sections/{sectionId}/prefs`
 *
 * Plex's docs don't say that it's for the admin only, but a managed user was refused (seen on 2026-12-27).
 */
export const getSectionPreferences: Fetcher<
  typeof getSectionPreferencesSchema,
  Preferences
> = async ({ sectionId, agent }, options) =>
  request(
    `server`,
    `/library/sections/${toSegment(sectionId)}/prefs`,
    { params: { agent } },
    options
  );
