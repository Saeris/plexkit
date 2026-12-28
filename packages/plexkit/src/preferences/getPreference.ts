import * as v from "valibot";
import type { Preferences } from "./types/Preference.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";

export const getPreferenceSchema = v.object({
  /** Of the `Preference`. */
  id: v.string()
});

/**
 * ### [See one setting of the server, the old way](https://developer.plex.tv/pms/#tag/Preferences/operation/preferencesGetGet)
 *
 * **GET** `/:/prefs/get`
 */
export const getPreference: Fetcher<
  typeof getPreferenceSchema,
  Preferences
> = async ({ id }, options) =>
  request(`server`, `/:/prefs/get`, { params: { id } }, options);
