import * as v from "valibot";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";
import { settingRangeSchema, type Settings } from "./types/Setting.js";

const settingValueSchema = v.union([
  v.string(),
  v.number(),
  v.boolean(),
  settingRangeSchema
]);

export const updateSettingsSchema = v.object({
  /** What to change, by the `id` of each `Setting`. A range takes both its `start` and its `end`. A list takes all of its entries in their order, each with its `id`, and those without a `value` keep theirs. */
  settings: v.record(
    v.string(),
    v.union([
      settingValueSchema,
      v.array(
        v.object({
          id: v.string(),
          value: v.exactOptional(settingValueSchema)
        })
      )
    ])
  )
});

/**
 * ### [Change settings of the server](https://developer.plex.tv/pms/#tag/Preferences/operation/preferenceSettingsPatchSlash)
 *
 * **PATCH** `/:/settings`
 *
 * **Destructive.** Changes how the server works for everyone who uses it.
 *
 * Only for the admin of the server.
 *
 * Either all of them are changed or none. If the server doesn't take one, the message of the `PlexApiError` says which and why. Needs version 1.43.6 of the server.
 */
export const updateSettings: Fetcher<
  typeof updateSettingsSchema,
  Settings
> = async ({ settings }, options) =>
  request(
    `server`,
    `/:/settings`,
    { method: `PATCH`, body: settings },
    options
  );
