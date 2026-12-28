import * as v from "valibot";
import type { Settings } from "./types/Setting.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";

export const getSettingsSchema = v.object({
  /** Only those in these groups, such as `network`. */
  group: v.exactOptional(v.array(v.string())),
  /** Also get what there is to know about groups, types and limitations. */
  includeMeta: v.exactOptional(v.boolean())
});

/**
 * ### [List the settings of the server](https://developer.plex.tv/pms/#tag/Preferences/operation/preferenceSettingsGetSlash)
 *
 * **GET** `/:/settings`
 *
 * The admin gets all of them, and others only what they may read. Needs version 1.43.6 of the server.
 */
export const getSettings: Fetcher<typeof getSettingsSchema, Settings> = async (
  { group, includeMeta },
  options
) =>
  request(`server`, `/:/settings`, { params: { group, includeMeta } }, options);
