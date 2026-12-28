import * as v from "valibot";
import type { Settings } from "./types/Setting.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";
import { toSegment } from "../utils/toSegment.js";

export const getSettingSchema = v.object({
  id: v.string()
});

/**
 * ### [See one setting of the server](https://developer.plex.tv/pms/#tag/Preferences/operation/preferenceSettingsGetId)
 *
 * **GET** `/:/settings/{id}`
 *
 * Needs version 1.43.6 of the server.
 */
export const getSetting: Fetcher<typeof getSettingSchema, Settings> = async (
  { id },
  options
) => request(`server`, `/:/settings/${toSegment(id)}`, undefined, options);
