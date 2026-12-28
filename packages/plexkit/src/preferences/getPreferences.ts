import type { Preferences } from "./types/Preference.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";

/**
 * ### [List the settings of the server, the old way](https://developer.plex.tv/pms/#tag/Preferences/operation/preferencesGetSlash)
 *
 * **GET** `/:/prefs`
 *
 * Someone who isn't the admin can read some of them too (seen on 2026-12-27). `getSettings` says more about each.
 */
export const getPreferences: Fetcher<null, Preferences> = async (options) =>
  request(`server`, `/:/prefs`, undefined, options);
