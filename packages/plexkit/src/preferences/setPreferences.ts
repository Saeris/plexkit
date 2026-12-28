import * as v from "valibot";
import type { Fetcher } from "../requests/Fetcher.js";
import { send } from "../requests/send.js";
import { valuesSchema } from "../validations/values.js";

export const setPreferencesSchema = v.object({
  /** What to change, by the `id` of each `Preference`. */
  prefs: valuesSchema
});

/**
 * ### [Change settings of the server, the old way](https://developer.plex.tv/pms/#tag/Preferences/operation/preferencesPutSlash)
 *
 * **PUT** `/:/prefs`
 *
 * **Destructive.** Changes how the server works for everyone who uses it.
 *
 * `updateSettings` says which ones it didn't take and why, but needs version 1.43.6 of the server.
 */
export const setPreferences: Fetcher<typeof setPreferencesSchema> = async (
  { prefs },
  options
) =>
  send(`server`, `/:/prefs`, { method: `PUT`, params: { ...prefs } }, options);
