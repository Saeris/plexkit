import * as v from "valibot";
import type { Fetcher } from "../requests/Fetcher.js";
import { send } from "../requests/send.js";
import { toSegment } from "../utils/toSegment.js";
import { valuesSchema } from "../validations/values.js";

export const setSectionPreferencesSchema = v.object({
  /** The `key` of a `Section`. */
  sectionId: v.string(),
  /** What to change, by the `id` of each `Preference`. */
  prefs: valuesSchema
});

/**
 * ### [Change the settings of a library](https://developer.plex.tv/pms/#tag/Library/operation/librarySectionPutPrefs)
 *
 * **PUT** `/library/sections/{sectionId}/prefs`
 *
 * **Destructive.** Changes how the library works for everyone who uses it.
 *
 * Only for the admin of the server.
 */
export const setSectionPreferences: Fetcher<
  typeof setSectionPreferencesSchema
> = async ({ sectionId, prefs }, options) =>
  send(
    `server`,
    `/library/sections/${toSegment(sectionId)}/prefs`,
    { method: `PUT`, params: { ...prefs } },
    options
  );
